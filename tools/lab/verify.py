"""Check that every output line in the new posts' ```text blocks appears in a real lab transcript."""
import glob, re, sys
norm = lambda l: re.sub(r"\s+", " ", l).strip()
real = set()
for f in glob.glob("tools/lab/transcripts/out-*.txt"):
    real |= {norm(l) for l in open(f).read().splitlines()}
posts = sys.argv[1:]
bad = 0
for p in posts:
    text = open(p).read()
    for block in re.findall(r"```text\n(.*?)```", text, re.S):
        for line in block.splitlines():
            n = norm(line)
            if not n or n == "[...]":
                continue
            if n not in real:
                bad += 1
                print(f"{p.split('/')[-1]}: NOT IN TRANSCRIPTS: {line}")
print("missing lines:", bad)
