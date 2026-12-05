"""Runnable regression tests for the five P0 professional courses.

These tests use only temporary local resources and Python's standard library.
"""
import shutil
import socket
import sqlite3
import subprocess
import tempfile
import unittest
from pathlib import Path

from python_reference import (
    MAX_FRAME, can_update_progress, get_course_progress,
    offline_url_decision, open_school_db, packet, read_exact,
    receive_packet, render_plain_text, set_course_progress, validate_slug,
)


class SQLCurriculumTests(unittest.TestCase):
    def setUp(self):
        self.db = open_school_db()
        self.db.execute("INSERT INTO course(id,title) VALUES(?,?)", ("intro", "Intro"))

    def tearDown(self):
        self.db.close()

    def test_roundtrip_progress(self):
        set_course_progress(self.db, "learner1", "intro", True)
        self.assertTrue(get_course_progress(self.db, "learner1", "intro"))
        set_course_progress(self.db, "learner1", "intro", False)
        self.assertFalse(get_course_progress(self.db, "learner1", "intro"))

    def test_parameterized_name_is_data(self):
        learner = "' OR 1=1 --"
        set_course_progress(self.db, learner, "intro", True)
        self.assertTrue(get_course_progress(self.db, learner, "intro"))
        self.assertIsNone(get_course_progress(self.db, "learner2", "intro"))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM progress").fetchone()[0], 1)

    def test_foreign_key_enforced(self):
        with self.assertRaises(sqlite3.IntegrityError):
            set_course_progress(self.db, "learner1", "missing", True)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM progress").fetchone()[0], 0)

    def test_progress_type_validated(self):
        with self.assertRaises(ValueError):
            set_course_progress(self.db, "learner1", "intro", 1)

    def test_db_constraints_reject_unexpected_progress(self):
        with self.assertRaises(sqlite3.IntegrityError):
            with self.db:
                self.db.execute(
                    "INSERT INTO progress(learner_id,course_id,done) VALUES(?,?,?)",
                    ("learner1", "intro", 2),
                )


class DefensiveSecurityTests(unittest.TestCase):
    def test_owner_only(self):
        self.assertTrue(can_update_progress("alice", "alice"))
        self.assertFalse(can_update_progress("alice", "bob"))
        self.assertFalse(can_update_progress(None, "alice"))
        self.assertFalse(can_update_progress("", ""))

    def test_slug_validation(self):
        self.assertEqual(validate_slug("intro-1"), "intro-1")
        for value in ("", "-intro", "../etc", "a" * 64, None, "A"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_slug(value)

    def test_output_encoding(self):
        text = '<b onclick="run()">example</b>'
        encoded = render_plain_text(text)
        self.assertIn("&lt;b", encoded)
        self.assertNotIn("<b", encoded)
        self.assertIn("&quot;", encoded)

    def test_offline_policy_no_requests(self):
        self.assertTrue(offline_url_decision("https://docs.example/guide"))
        for candidate in (
            "https://127.0.0.1/admin",
            "http://docs.example/guide",
            "https://docs.example.evil.invalid/",
            "https://user:pass@docs.example/",
            "file:///etc/passwd",
            "https://docs.example:123/",
            "https://docs.example:bad/",
        ):
            self.assertFalse(offline_url_decision(candidate))


class NetworkingCurriculumTests(unittest.TestCase):
    def test_packet_roundtrip_on_local_socket_pair(self):
        left, right = socket.socketpair()
        with left, right:
            payload = b"DYRAXIUM\x00\x01"
            left.sendall(packet(payload))
            self.assertEqual(receive_packet(right), payload)

    def test_empty_frame(self):
        left, right = socket.socketpair()
        with left, right:
            left.sendall(packet(b""))
            self.assertEqual(receive_packet(right), b"")

    def test_reject_oversized_frame(self):
        with self.assertRaises(ValueError):
            packet(b"X" * (MAX_FRAME + 1))

    def test_truncated_frame_detected(self):
        left, right = socket.socketpair()
        with right:
            left.sendall(b"\x00\x00\x00\x06hi")
            left.close()
            with self.assertRaises(EOFError):
                receive_packet(right)


@unittest.skipUnless(shutil.which("git"), "Git not available")
class ProfessionalGitTests(unittest.TestCase):
    @staticmethod
    def git(directory, *args):
        return subprocess.check_output(
            ["git", "-C", str(directory), *args], text=True, stderr=subprocess.PIPE,
            timeout=10,
        ).strip()

    def test_local_history_and_revert(self):
        with tempfile.TemporaryDirectory(prefix="dyx-p0-git-") as dirname:
            path = Path(dirname)
            self.git(path, "init", "-b", "main")
            (path / "README.md").write_text("one\n", encoding="utf-8")
            self.git(path, "add", "README.md")
            self.git(path, "-c", "user.name=DYX Lab",
                     "-c", "user.email=lab@users.noreply.github.com",
                     "commit", "-m", "docs: add initial note")
            original = self.git(path, "rev-parse", "HEAD")
            (path / "README.md").write_text("two\n", encoding="utf-8")
            self.git(path, "add", "README.md")
            self.git(path, "-c", "user.name=DYX Lab",
                     "-c", "user.email=lab@users.noreply.github.com",
                     "commit", "-m", "docs: update note")
            changed = self.git(path, "rev-parse", "HEAD")
            self.assertNotEqual(original, changed)
            self.git(path, "-c", "user.name=DYX Lab",
                     "-c", "user.email=lab@users.noreply.github.com",
                     "revert", "--no-edit", "HEAD")
            self.assertEqual((path / "README.md").read_text(encoding="utf-8"), "one\n")
            self.assertEqual(self.git(path, "status", "--porcelain"), "")

    def test_git_isolation_no_global_settings(self):
        with tempfile.TemporaryDirectory(prefix="dyx-p0-git-") as dirname:
            path = Path(dirname)
            self.git(path, "init", "-b", "main")
            self.assertEqual(self.git(path, "branch", "--show-current"), "main")


if __name__ == "__main__":
    unittest.main()
