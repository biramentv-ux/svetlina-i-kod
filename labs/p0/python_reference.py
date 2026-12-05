"""Reference implementations for DYRAXIUM P0 practical labs.

Standard-library-only and safe by design: no network requests to third parties,
no real accounts or credentials, no persistent user data.
"""
import html
import ipaddress
import re
import socket
import sqlite3
import struct
from urllib.parse import urlsplit

MAX_FRAME = 64 * 1024
SLUG = re.compile(r"[a-z0-9][a-z0-9-]{0,62}\Z", re.ASCII)


def open_school_db() -> sqlite3.Connection:
    """Create an independent in-memory database for each test."""
    conn = sqlite3.connect(":memory:")
    conn.execute("PRAGMA foreign_keys=ON")
    conn.executescript(
        """
        CREATE TABLE course (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL
        );
        CREATE TABLE progress (
          learner_id TEXT NOT NULL,
          course_id TEXT NOT NULL REFERENCES course(id),
          done INTEGER NOT NULL CHECK(done IN(0, 1)),
          PRIMARY KEY (learner_id, course_id)
        );
        """
    )
    return conn


def set_course_progress(conn: sqlite3.Connection, learner: str,
                        course: str, done: bool) -> None:
    if not learner or not course or type(done) is not bool:
        raise ValueError("Invalid progress")
    # Placeholders keep untrusted strings out of executable SQL syntax.
    with conn:
        conn.execute(
            """
            INSERT INTO progress(learner_id, course_id, done) VALUES (?, ?, ?)
            ON CONFLICT(learner_id, course_id) DO UPDATE SET done=excluded.done
            """,
            (learner, course, int(done)),
        )


def get_course_progress(conn: sqlite3.Connection, learner: str,
                        course: str) -> bool | None:
    row = conn.execute(
        "SELECT done FROM progress WHERE learner_id=? AND course_id=?",
        (learner, course),
    ).fetchone()
    return bool(row[0]) if row is not None else None


def can_update_progress(actor_id: str | None, owner_id: str) -> bool:
    """A deliberately tiny local ownership rule; not production authentication."""
    return isinstance(actor_id, str) and bool(actor_id) and actor_id == owner_id


def validate_slug(value: object) -> str:
    if not isinstance(value, str) or not SLUG.fullmatch(value):
        raise ValueError("Invalid course slug")
    return value


def render_plain_text(value: str) -> str:
    """Encode untrusted text for HTML *text node* context only."""
    return html.escape(value, quote=True)


def offline_url_decision(url: str) -> bool:
    """Pure demonstration. Never makes a request and is NOT an SSRF-safe fetcher.

    A real server must additionally enforce network egress controls, DNS
    resolution checks, redirect policy, allowlists and timeout budgets.
    """
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname:
        return False
    hostname = parsed.hostname.lower().rstrip(".")
    if hostname != "docs.example":
        return False
    if parsed.username is not None or parsed.password is not None:
        return False
    try:
        return parsed.port in (None, 443)
    except ValueError:
        return False


def packet(payload: bytes) -> bytes:
    if len(payload) > MAX_FRAME:
        raise ValueError("Frame too large")
    return struct.pack("!I", len(payload)) + payload


def read_exact(sock: socket.socket, n: int) -> bytes:
    result = bytearray()
    while len(result) < n:
        chunk = sock.recv(n - len(result))
        if not chunk:
            raise EOFError("Connection closed in the middle of a frame")
        result.extend(chunk)
    return bytes(result)


def receive_packet(sock: socket.socket) -> bytes:
    length = struct.unpack("!I", read_exact(sock, 4))[0]
    if length > MAX_FRAME:
        raise ValueError("Frame larger than 64 KiB")
    return read_exact(sock, length)
