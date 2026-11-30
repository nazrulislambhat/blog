"""Build content/posts/<slug>.images.json for the 9 new posts, with terminal images cut from the real transcripts."""
import json, pathlib
LAB = pathlib.Path("tools/lab")
POSTS = pathlib.Path("web/content/posts")

def excerpt(out, cmds):
    """Lines for the given commands (exact '$ cmd' strings) and their output, from a transcript."""
    lines = (LAB / "transcripts" / out).read_text().splitlines()
    res, pos = [], 0
    for c in cmds:
        i = lines.index(f"$ {c}", pos)          # search forward: a repeated command gets ITS OWN output
        pos = i + 1
        res.append(lines[i])
        j = i + 1
        while j < len(lines) and not lines[j].startswith("$ "):
            res.append(lines[j]); j += 1
    # output lines starting with post_assets' markup prefixes would be restyled; guard
    return [("  " + l if l[:2] in ("# ", "! ", "+ ", "~ ") else l) for l in res]

def spec(slug, title, meta, terminals, extra=()):
    imgs = [{"kind": "og", "file": f"fossnoobs-{slug}-thumbnail.webp", "title": title, "meta": meta}]
    for f, t, cmds, out in terminals:
        imgs.append({"kind": "terminal", "file": f, "title": t, "lines": excerpt(out, cmds)})
    imgs += list(extra)
    d = {"outdir": f"web/public/images/posts/{slug}", "images": imgs}
    (POSTS / f"{slug}.images.json").write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
    print(slug, len(imgs))

T = "noob@fossnoobs: ~"
M = ["tested on Ubuntu 24.04", ]
spec("find-large-files-linux", "How to find large files on Linux", M + ["6 min read"],
     [("du-sort-largest-files.webp", T, ["du -ah ~ 2>/dev/null | sort -rh | head -n 8", "find ~ -type f -size +100M -exec du -h {} + | sort -rh"], "out-p1.txt")])
spec("kill-frozen-program-linux", "How to kill a frozen program on Linux", M + ["6 min read"],
     [("pkill-and-kill-9.webp", T, ["pgrep -a frozen-app", "kill 15", "~/apps/stubborn-app &", "pkill stubborn-app", "pgrep -a stubborn-app", "pkill -9 stubborn-app", "pgrep -a stubborn-app"], "out-p2.txt")])
spec("grep-search-text-in-files", "How to search inside files with grep", M + ["6 min read"],
     [("grep-log-file.webp", "noob@fossnoobs: ~/project", ["grep ERROR logs/app.log", "grep -n -i error logs/app.log", "grep -rn -i todo src"], "out-p3.txt")])
spec("fix-unable-to-locate-package", "Fix: E: Unable to locate package", M + ["6 min read"],
     [("apt-update-fixes-unable-to-locate.webp", T, ["sudo apt install btop", "grep Components /etc/apt/sources.list.d/ubuntu.sources"], "out-p4.txt")])
spec("fix-permission-denied-linux", "Fix: Permission denied on Linux", M + ["6 min read"],
     [("chmod-x-fixes-permission-denied.webp", "noob@fossnoobs: ~/scripts", ["./backup.sh", "ls -l backup.sh", "chmod +x backup.sh", "ls -l backup.sh", "./backup.sh"], "out-p5.txt")])
spec("fix-no-space-left-on-device", "Fix: No space left on device", M + ["7 min read"],
     [("df-before-after.webp", T, ["cp /usr/bin/btop /mnt/tiny/", "df -h /mnt/tiny", "df -i /mnt/inodes"], "out-p6.txt")])
spec("windows-commands-linux-equivalents", "Windows commands and their Linux equivalents", ["tested on Ubuntu 24.04", "cheat sheet"], [],
     [{"kind": "cheatsheet", "file": "windows-linux-commands-cheat-sheet.webp", "title": "Windows → Linux", "subtitle": "The Command Prompt commands you know, in the Linux terminal",
       "labels": ["WINDOWS", "LINUX", "WHAT IT DOES"],
       "groups": [
         {"name": "Files and folders", "rows": [["dir", "ls -l", "List files"], ["type file.txt", "cat file.txt", "Print a file"], ["copy a b", "cp a b", "Copy a file"], ["move / ren", "mv a b", "Move or rename"], ["del file", "rm file", "Delete (no Recycle Bin)"], ["findstr", "grep", "Search inside files"], ["fc a b", "diff a b", "Compare two files"]]},
         {"name": "System and network", "rows": [["cls", "clear", "Clear the screen"], ["where", "which", "Find a program"], ["ipconfig", "ip a", "Network addresses"], ["tasklist", "ps aux", "Running programs"], ["taskkill", "pkill", "Stop a program"], ["winget install", "sudo apt install", "Install software"]]}]}])
spec("linux-folder-structure-for-windows-users", "Where's my C: drive? Linux folders explained", M + ["6 min read"],
     [("ls-root-folder.webp", T, ["ls /", "echo $HOME", "ls ~"], "out-p8.txt")])
spec("install-software-ubuntu-apt", "How to install software on Ubuntu with apt", M + ["7 min read"],
     [("apt-install-cowsay.webp", "noob@fossnoobs: ~", ["cowsay \"Hello from Linux\"", "which cowsay"], "out-p9.txt")])
