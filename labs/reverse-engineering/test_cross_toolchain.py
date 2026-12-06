"""Independent-format oracle smoke checks against *self-compiled* C, Rust and Go.

These tests use the machine's installed tools. They never download, analyze
third-party artifacts, or attach to other processes. Absence of optional
toolchains is a reported SKIP, never a PASS.

Windows: gcc from MSYS2 emits a PE image; read its signature using our parser
and use GNU objdump for section/disassembly inspection.
Linux: gcc emits ELF; use readelf and objdump as two independent views.
"""
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

from safe_headers import elf_header, pe_header

ROOT = Path(__file__).parent
IS_WINDOWS = sys.platform == "win32"


def tool(name):
    result = shutil.which(name)
    if result:
        return result
    if IS_WINDOWS:
        fallback = Path("C:/msys64/ucrt64/bin") / (name + ".exe")
        if fallback.is_file():
            return str(fallback)
    return None


def invoke(argv, timeout=60, expected=0, env=None):
    actual_env = os.environ.copy()
    if IS_WINDOWS:
        actual_env["PATH"] = str(Path("C:/msys64/ucrt64/bin")) + os.pathsep + actual_env.get("PATH", "")
    if env:
        actual_env.update(env)
    result = subprocess.run(argv, capture_output=True, text=True, timeout=timeout, env=actual_env)
    if result.returncode != expected:
        raise AssertionError(
            "command failed (return %s, expected %s): %r\nstdout=%s\nstderr=%s"
            % (result.returncode, expected, argv, result.stdout[-1200:], result.stderr[-1200:])
        )
    return result.stdout


@unittest.skipUnless(tool("gcc") and tool("objdump"), "GCC and objdump required for binary oracles")
class NativeCOracle(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory(prefix="dyraxium-re-oracle-")
        cls.addClassCleanup(cls.tmp.cleanup)
        base = Path(cls.tmp.name)
        cls.files = []
        for flags, kind in [(["-O0", "-g"], "debug"), (["-O2"], "optimized")]:
            output = base / (kind + (".exe" if IS_WINDOWS else ""))
            invoke([tool("gcc"), "-std=c11", *flags, str(ROOT/"fixture.c"), "-o", str(output)], timeout=90)
            cls.files.append(output)

    def test_native_headers_agree_with_binary_tool(self):
        for file in self.files:
            with self.subTest(file=file.name):
                data = file.read_bytes()
                if IS_WINDOWS:
                    self.assertEqual(pe_header(data)["format"], "PE")
                    self.assertTrue(data.startswith(b"MZ"))
                else:
                    self.assertEqual(elf_header(data)["format"], "ELF")
                    self.assertTrue(data.startswith(b"\x7fELF"))
                out = invoke([tool("objdump"), "-f", str(file)])
                self.assertIn("file format", out.lower())
                self.assertGreater(len(out), 80)

    def test_disassembly_has_owned_main(self):
        for file in self.files:
            with self.subTest(file=file.name):
                out = invoke([tool("objdump"), "-d", str(file)])
                self.assertGreater(len(out), 400)
                self.assertIn("main", out.lower())

    def test_section_headers_present(self):
        for file in self.files:
            with self.subTest(file=file.name):
                out = invoke([tool("objdump"), "-h", str(file)])
                self.assertIn(".text", out)
                self.assertGreater(len(out), 150)

    def test_readelf_on_elf_only(self):
        if IS_WINDOWS:
            self.skipTest("PE executable: readelf is ELF-only, inspect with objdump")
        if not tool("readelf"):
            self.skipTest("readelf not installed")
        for file in self.files:
            out = invoke([tool("readelf"), "-h", str(file)])
            self.assertIn("ELF Header:", out)
            self.assertIn("Class:", out)
            self.assertIn("Machine:", out)

    def test_sha256_and_two_builds(self):
        digests = [hashlib.sha256(file.read_bytes()).hexdigest() for file in self.files]
        self.assertEqual(len(set(digests)), 2, "Build variants should have different bytes")
        self.assertTrue(all(len(digest) == 64 for digest in digests))

    def test_behavior_cross_optimization(self):
        for arg in ("0", "7", "99", "100"):
            first = invoke([str(self.files[0]), arg])
            second = invoke([str(self.files[1]), arg])
            self.assertEqual(first, second, "Behavior differs at input " + arg)


class OtherLanguageOracles(unittest.TestCase):
    def test_rustc_owned_fixture(self):
        compiler = tool("rustc")
        if not compiler:
            self.skipTest("Rust compiler not installed")
        with tempfile.TemporaryDirectory(prefix="dyraxium-re-rust-") as directory:
            output = Path(directory) / ("own_rust.exe" if IS_WINDOWS else "own_rust")
            invoke([compiler, "--edition=2021", str(ROOT/"own_rust.rs"), "-o", str(output)],timeout=120)
            self.assertEqual(invoke([str(output), "7"]).strip(), "DYRAXIUM:7:small")
            self.assertEqual(invoke([str(output), "100"]).strip(), "DYRAXIUM:100:large")
            self.assertEqual(invoke([str(output), "101"], expected=2), "")

    def test_go_owned_fixture(self):
        compiler = tool("go")
        if not compiler:
            self.skipTest("Go compiler not installed")
        with tempfile.TemporaryDirectory(prefix="dyraxium-re-go-") as directory:
            output = Path(directory) / ("own_go.exe" if IS_WINDOWS else "own_go")
            env = {"GOTOOLCHAIN": "local", "GOPROXY": "off", "GOSUMDB": "off", "GOWORK": "off", "CGO_ENABLED":"0"}
            invoke([compiler, "build", "-o", str(output), str(ROOT/"own_go.go")], timeout=180, env=env)
            self.assertEqual(invoke([str(output), "7"]).strip(), "DYRAXIUM:7:small")
            self.assertEqual(invoke([str(output), "100"]).strip(), "DYRAXIUM:100:large")
            self.assertEqual(invoke([str(output), "-1"], expected=2), "")


if __name__ == "__main__":
    unittest.main()
