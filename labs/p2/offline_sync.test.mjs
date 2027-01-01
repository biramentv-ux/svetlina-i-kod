import assert from "node:assert/strict";
import test from "node:test";
import {
  applyPull,
  backoffMs,
  classifySyncError,
  crashRestore,
  createNote,
  createStore,
  migrate,
  redactLog,
  saveDraft,
  updateNote,
  validateDraft,
} from "./offline_sync.mjs";

test("draft validation accepts trimmed text and rejects empty or overlong input", () => {
  assert.equal(validateDraft("  hello  "), "hello");
  assert.throws(() => validateDraft("   "), /invalid_body/);
  assert.throws(() => validateDraft("x".repeat(281)), /invalid_body/);
});

test("schema v1 migrates to v2 and unknown versions fail", () => {
  const migrated = migrate({ schema_version: 1, notes: [{ id: "n1", body: "a", rev: 1 }] });
  assert.equal(migrated.schema_version, 2);
  assert.equal(migrated.notes[0].pinned, false);
  assert.throws(() => migrate({ schema_version: 9, notes: [], outbox: [] }), /unknown_schema/);
  assert.throws(() => migrate(null), /corrupt_store/);
});

test("create is idempotent for the same client_op_id", () => {
  const store = createStore();
  const first = createNote(store, { id: "n1", body: "offline", client_op_id: "op-1" });
  const second = createNote(store, { id: "n1", body: "offline", client_op_id: "op-1" });
  assert.equal(first.id, second.id);
  assert.equal(store.notes.length, 1);
  assert.equal(store.outbox.length, 1);
});

test("update detects conflict and ignores duplicate op id", () => {
  const store = createStore();
  createNote(store, { id: "n1", body: "one", client_op_id: "op-1" });
  const conflict = updateNote(store, { id: "n1", body: "two", base_rev: 0, client_op_id: "op-2" });
  assert.equal(conflict.status, "conflict");
  const updated = updateNote(store, { id: "n1", body: "two", base_rev: 1, client_op_id: "op-2" });
  assert.equal(updated.status, "updated");
  assert.equal(updated.note.rev, 2);
  const dup = updateNote(store, { id: "n1", body: "three", base_rev: 2, client_op_id: "op-2" });
  assert.equal(dup.status, "duplicate");
  assert.equal(store.notes[0].rev, 2);
});

test("crash restore keeps pending outbox and flushed draft", () => {
  const store = createStore();
  saveDraft(store, "draft text");
  createNote(store, { id: "n1", body: "saved", client_op_id: "op-1" });
  const restored = crashRestore(JSON.stringify(store));
  assert.equal(restored.outbox[0].status, "pending");
  assert.equal(restored.notes[0].body, "saved");
});

test("sync error classification separates retryable and terminal failures", () => {
  assert.deepEqual(classifySyncError({ offline: true }), { retry: true, status: "pending" });
  assert.deepEqual(classifySyncError({ status: 503 }), { retry: true, status: "pending" });
  assert.deepEqual(classifySyncError({ status: 400 }), { retry: false, status: "failed" });
  assert.deepEqual(classifySyncError({ invalidJson: true, status: 200 }), { retry: false, status: "failed" });
  assert.deepEqual(classifySyncError({ status: 200 }), { retry: false, status: "acked" });
});

test("backoff caps at 8s and pull does not clobber pending local notes", () => {
  assert.equal(backoffMs(0), 1000);
  assert.equal(backoffMs(3), 8000);
  assert.equal(backoffMs(6), 8000);
  const store = createStore();
  createNote(store, { id: "n1", body: "local", client_op_id: "op-1" });
  const pulled = applyPull(store, [{ id: "n1", body: "remote", rev: 9 }], { cursor: "c0", next_cursor: "c1" });
  assert.equal(pulled.store.notes[0].body, "local");
  const failed = applyPull(store, [{ id: "n2", body: "x", rev: 1 }], { cursor: "c1", next_cursor: "c2", failed: true });
  assert.equal(failed.cursor, "c1");
});

test("diagnostic logs drop note body and tokens", () => {
  const redacted = redactLog({
    event: "sync_failed",
    client_op_id: "op-1",
    status: 503,
    schema_version: 2,
    app: "0.1.0",
    body: "secret note",
    token: "abc",
  });
  assert.equal(redacted.body, undefined);
  assert.equal(redacted.token, undefined);
  assert.equal(redacted.client_op_id, "op-1");
});
