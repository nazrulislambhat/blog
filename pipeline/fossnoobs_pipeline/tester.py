"""Runs every tip's commands in a clean container and stores the real output.

Backends
- docker (CI, default): `docker run --rm` per tip, image from the tip, hostname "fossnoobs".
- local (dev only): runs the same script in a temp folder on this machine, as the current user.
  Used where Docker Hub is unreachable. Setup lines that need root are run with sudo -n if available.

Nothing a viewer sees is typed by Claude: the slides, Short and X image show `steps[].output` from here.
"""
import re
import shlex
import subprocess
import tempfile

ANSI = re.compile(r"\x1b\[[0-9;?]*[A-Za-z]")
MAX_LINES = 14
MAX_COLS = 110   # wider lines wrap on the slides; nothing is cut below this
MARK = "@@FN@@"


def _script(tip, workdir):
    lines = ["export TERM=dumb COLUMNS=64 LC_ALL=C.UTF-8 DEBIAN_FRONTEND=noninteractive", "set +e"]
    lines.append(f"mkdir -p {shlex.quote(workdir)} && cd {shlex.quote(workdir)}")
    for s in tip.get("setup", []):
        lines.append(f"( {s} ) >/tmp/fn-setup.log 2>&1 || {{ echo '{MARK}SETUPFAIL'; tail -5 /tmp/fn-setup.log; exit 90; }}")
        lines.append(f"cd {shlex.quote(workdir)}")
    for i, s in enumerate(tip["steps"]):
        lines.append(f"echo '{MARK}STEP {i}'")
        lines.append(f"bash -c {shlex.quote(s['cmd'])} 2>&1 </dev/null")
        lines.append(f"echo \"{MARK}EXIT $?\"")
    return "\n".join(lines) + "\n"


def _run_docker(tip, timeout):
    workdir = tip.get("workdir", "/root")
    cmd = ["docker", "run", "--rm", "--hostname", "fossnoobs", "--memory", "1g", "--cpus", "2",
           "-i", tip["image"], "bash", "-s"]
    return subprocess.run(cmd, input=_script(tip, workdir), capture_output=True, text=True, timeout=timeout)


def _run_local(tip, timeout):
    with tempfile.TemporaryDirectory(prefix="fn-") as tmp:
        workdir = tip.get("workdir", "/root").replace("/root", tmp, 1)
        t = dict(tip)
        sudo = "sudo -n " if subprocess.run(["sudo", "-n", "true"], capture_output=True).returncode == 0 else ""
        t["setup"] = [re.sub(r"^(apt-get|apt|dnf|fallocate|useradd)\b", sudo + r"\1", s).replace("/root", tmp)
                      for s in tip.get("setup", [])]
        t["steps"] = [{**s, "cmd": s["cmd"].replace("/root", tmp)} for s in tip["steps"]]
        r = subprocess.run(["bash", "-s"], input=_script(t, workdir), capture_output=True, text=True,
                           timeout=timeout, cwd=tmp, env={"HOME": tmp, "PATH": "/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"})
        r.stdout = r.stdout.replace(tmp, "/root")
        return r


def clean(text):
    out = []
    for line in ANSI.sub("", text).replace("\r", "").splitlines():
        line = line.rstrip().expandtabs(8)
        out.append(line if len(line) <= MAX_COLS else line[: MAX_COLS - 1] + "…")
    while out and not out[-1]:
        out.pop()
    if len(out) > MAX_LINES:
        out = out[: MAX_LINES - 1] + ["…"]
    return "\n".join(out)


def run_tip(tip, backend="docker", timeout=300):
    """Returns (ok, reason). On success fills steps[i].output, steps[i].exit and tip.tested."""
    try:
        r = (_run_docker if backend == "docker" else _run_local)(tip, timeout)
    except subprocess.TimeoutExpired:
        return False, "timed out"
    if f"{MARK}SETUPFAIL" in r.stdout:
        return False, "setup failed: " + r.stdout.split(f"{MARK}SETUPFAIL", 1)[1].strip()[-300:]
    parts = r.stdout.split(f"{MARK}STEP ")[1:]
    if len(parts) != len(tip["steps"]):
        return False, f"ran {len(parts)} of {len(tip['steps'])} steps: {r.stderr.strip()[-300:]}"
    combined = []
    for step, part in zip(tip["steps"], parts):
        body = part.split("\n", 1)[1] if "\n" in part else ""
        body, _, code = body.rpartition(f"{MARK}EXIT ")
        code = int(code.strip() or 1)
        step["exit"], step["output"] = code, clean(body)
        combined.append(body)
        if step.get("expect_fail"):
            if code == 0:
                return False, f"step was meant to fail but exited 0: {step['cmd']}"
        elif code != 0:
            return False, f"exit {code}: {step['cmd']}: {clean(body)[-200:]}"
    allout = "\n".join(combined)
    missing = [e for e in tip["expect"] if e not in allout]
    if missing:
        return False, f"expected text not in output: {missing}"
    if tip.get("error") and tip["error"] not in allout:
        return False, f"error text not reproduced: {tip['error']}"
    tip["tested"] = {"image": tip["image"], "backend": backend}
    return True, "ok"
