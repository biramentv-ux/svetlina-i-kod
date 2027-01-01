/**
 * Teaching offline-sync core for the DYRAXIUM mobile course.
 * No device APIs, network calls, or personal data.
 */

export function validateDraft(body) {
  if (typeof body !== "string") throw new Error("invalid_body");
  const trimmed = body.trim();
  if (!trimmed || trimmed.length > 280) throw new Error("invalid_body");
  return trimmed;
}

export function createStore(snapshot = { schema_version: 1, notes: [], outbox: [], draft: "" }) {
  return migrate(structuredClone(snapshot));
}

export function migrate(store) {
  if (!store || typeof store !== "object") throw new Error("corrupt_store");
  if (store.schema_version === 1) {
    store = {
      schema_version: 2,
      notes: (store.notes ?? []).map((note) => ({ pinned: false, ...note })),
      outbox: store.outbox ?? [],
      draft: store.draft ?? "",
    };
  }
  if (store.schema_version !== 2) throw new Error("unknown_schema");
  if (!Array.isArray(store.notes) || !Array.isArray(store.outbox)) throw new Error("corrupt_store");
  return store;
}

export function saveDraft(store, body) {
  store.draft = typeof body === "string" ? body : "";
  return store.draft;
}

export function createNote(store, { id, body, client_op_id }) {
  const text = validateDraft(body);
  if (!id || !client_op_id) throw new Error("missing_id");
  const existing = store.outbox.find((op) => op.client_op_id === client_op_id);
  if (existing) return store.notes.find((note) => note.id === existing.note_id);
  if (store.notes.some((note) => note.id === id)) throw new Error("duplicate_note");
  const note = { id, body: text, rev: 1, pinned: false };
  store.notes.push(note);
  store.outbox.push({ client_op_id, type: "create", note_id: id, status: "pending", attempts: 0 });
  store.draft = "";
  return note;
}

export function updateNote(store, { id, body, base_rev, client_op_id }) {
  const text = validateDraft(body);
  const replay = store.outbox.find((op) => op.client_op_id === client_op_id);
  if (replay) return { status: "duplicate", note: store.notes.find((note) => note.id === replay.note_id) };
  const note = store.notes.find((item) => item.id === id);
  if (!note) throw new Error("missing_note");
  if (note.rev !== base_rev) return { status: "conflict", local: { ...note }, remote: { id, body: text, base_rev } };
  note.body = text;
  note.rev += 1;
  store.outbox.push({ client_op_id, type: "update", note_id: id, status: "pending", attempts: 0 });
  return { status: "updated", note };
}

export function classifySyncError(result) {
  if (!result || result.offline) return { retry: true, status: "pending" };
  if (result.timeout) return { retry: true, status: "pending" };
  if (result.status === 503) return { retry: true, status: "pending" };
  if (result.status === 400 || result.invalidJson) return { retry: false, status: "failed" };
  if (result.status >= 200 && result.status < 300) return { retry: false, status: "acked" };
  return { retry: true, status: "pending" };
}

export function backoffMs(attempt) {
  if (!Number.isInteger(attempt) || attempt < 0) throw new Error("invalid_attempt");
  return Math.min(8000, 1000 * 2 ** attempt);
}

export function applyPull(store, items, { cursor, next_cursor, failed = false }) {
  if (failed) return { store, cursor };
  const pendingIds = new Set(store.outbox.filter((op) => op.status === "pending").map((op) => op.note_id));
  for (const item of items) {
    if (pendingIds.has(item.id)) continue;
    const local = store.notes.find((note) => note.id === item.id);
    if (!local) store.notes.push({ pinned: false, ...item });
    else if (item.rev > local.rev) Object.assign(local, item);
  }
  return { store, cursor: next_cursor };
}

export function redactLog(event) {
  return {
    event: event.event,
    client_op_id: event.client_op_id,
    status: event.status,
    schema_version: event.schema_version,
    app: event.app,
  };
}

export function crashRestore(serialized) {
  return migrate(JSON.parse(serialized));
}
