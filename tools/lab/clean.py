"""Turn raw pty output into the final screen text a reader would see."""
import re
import sys

raw = sys.stdin.buffer.read().decode("utf-8", "replace")
raw = raw.split("@@LAB-START@@", 1)[-1]
raw = re.sub(r"\x1b7[\s\S]*?\x1b8", "", raw)          # dpkg progress bar: drawn between save/restore cursor, erased at the end
raw = re.sub(r"\x1b\[\d+;\d+r", "", raw)                # scroll-region set/reset used by that bar
CSI = re.compile(r"\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b[()][0-9A-B]|\x1b[=>]|\x07")
out = []
for line in raw.replace("\r\n", "\n").split("\n"):
    line = CSI.sub("", line)
    if "\r" in line:                      # progress text overwritten in place: keep what's left on screen
        segs = line.split("\r")
        screen = ""
        for s in segs:
            screen = s + screen[len(s):]
        line = screen
    out.append(re.sub(r"@@P\d+@@", "", line).rstrip().expandtabs(8))
text = "\n".join(out).lstrip("\n")
text = re.sub(r"\n?\$ exit\s*$", "", text.rstrip())
text = re.sub(r"\n?\$ $", "", text)
print(text)
