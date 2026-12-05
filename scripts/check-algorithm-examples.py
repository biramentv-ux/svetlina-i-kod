from pathlib import Path
import re, subprocess, sys
count=0
for p in sorted(Path("lessons/algoritmi-strukturi-danni").glob("*.md")):
    for code in re.findall(r"```python\n(.*?)\n```",p.read_text(encoding="utf-8"),re.S):
        subprocess.run([sys.executable,"-I","-c",code],check=True,timeout=15)
        count+=1
assert count>=20
print(f"{count} examples passed")
