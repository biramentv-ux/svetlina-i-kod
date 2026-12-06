"""Optional compiler smoke tests for the self-authored C fixture.

Runs only if a local C compiler is available. No downloaded binaries.
"""
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

SOURCE = Path(__file__).with_name("fixture.c")
COMPILER = shutil.which("cc") or shutil.which("gcc") or shutil.which("clang")


@unittest.skipUnless(COMPILER, "C compiler unavailable; Python parser labs remain mandatory")
class OwnCompiledFixtureTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix="dyraxium-re-own-")
        self.addCleanup(self.temp.cleanup)
        folder = Path(self.temp.name)
        self.executables=[]
        for flags,tag in [(("-O0","-g"),"debug"),(("-O2",),"optimized")]:
            dest=folder / ("own_"+tag)
            cmd=[COMPILER,"-std=c11","-Wall","-Wextra",*flags,str(SOURCE),"-o",str(dest)]
            subprocess.run(cmd, check=True, capture_output=True, timeout=30)
            self.executables.append(dest)

    def invoke(self, exe, arg):
        return subprocess.run([str(exe),arg], capture_output=True,text=True,timeout=10)

    def test_equivalent_behavior_across_optimizations(self):
        for arg in ("0","1","7","30","100"):
            first=self.invoke(self.executables[0],arg)
            second=self.invoke(self.executables[1],arg)
            self.assertEqual(first.returncode,0)
            self.assertEqual(second.returncode,0)
            self.assertEqual(first.stdout,second.stdout)

    def test_invalid_input_rejected_without_crash(self):
        for arg in ("-1","101","not-a-number","9999999999999999999999999999999"):
            for exe in self.executables:
                result=self.invoke(exe,arg)
                self.assertEqual(result.returncode,2)
                self.assertIn("invalid input",result.stderr)

    def test_output_format(self):
        for exe in self.executables:
            for arg in ("0","7","100"):
                result=self.invoke(exe,arg)
                tokens=result.stdout.strip().split()
                self.assertEqual(len(tokens),2)
                self.assertTrue(tokens[0].isdigit())
                self.assertIn(tokens[1],("0","1","2"))


if __name__=="__main__":
    unittest.main()
