"""Type commands into an interactive bash in a pseudo-terminal, one at a time, waiting for the prompt each time.
Runs inside the chroot as the test user. Usage: python3 drive.py <commands-file>"""
import os
import pty
import select
import sys
import time

import re
PROMPT = re.compile(rb"@@P(\d+)@@")
lines = open(sys.argv[1]).read().splitlines()
pid, fd = pty.fork()
if pid == 0:
    os.execvp("bash", ["bash", "--norc", "--noediting", "-i"])

buf = bytearray()


def read_until_prompt(timeout=900, want=None):
    """Read until the prompt numbered `want` appears (bash's \\# command counter), or any prompt if want is None."""
    start = len(buf)
    deadline = time.time() + timeout
    while time.time() < deadline:
        r, _, _ = select.select([fd], [], [], 0.2)
        if r:
            try:
                data = os.read(fd, 65536)
            except OSError:
                return False
            if not data:
                return False
            buf.extend(data)
            nums = [int(m.group(1)) for m in PROMPT.finditer(buf[start:])]
            if nums and (want is None or max(nums) >= want):
                time.sleep(0.05)
                return max(nums)
    return False


os.write(fd, b"stty -echo cols 100 rows 50; export PS1='@@P\\#@@$ ' PS2='> ' LANG=C.UTF-8 PROMPT_COMMAND='__s=$?'; cd ~; echo @@LAB-\"\"START@@\n")
n = read_until_prompt(30) or 1
for line in lines:
    os.write(fd, line.encode() + b"\n")
    n = read_until_prompt(want=n + 1)
    if not n:
        buf.extend(b"\n[lab: timed out]\n")
        break
os.write(fd, b"exit\n")
time.sleep(0.3)
try:
    while True:
        r, _, _ = select.select([fd], [], [], 0.5)
        if not r:
            break
        data = os.read(fd, 65536)
        if not data:
            break
        buf.extend(data)
except OSError:
    pass
sys.stdout.buffer.write(bytes(buf))
