"""Newsletter lead magnet: the fossnoobs Linux cheat sheet (A4, 2 pages, brand fonts).
Every command on it appears in a tested fossnoobs how-to. Run: python brand/tools/cheatsheet_pdf.py"""
import html, os, pathlib, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import C, lockup  # noqa: E402
from render import svg_inline, FONTS as FONT_CSS  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parents[1] / "assets/08-lead-magnets/fossnoobs-linux-cheat-sheet.pdf"
e = html.escape
SECTIONS = [
  ("Find what's using your disk", "find-large-files-linux", [
    ("du -ah ~ 2>/dev/null | sort -rh | head", "biggest files and folders first"),
    ("du -h --max-depth=1 ~ | sort -rh", "folder totals, hidden ones included"),
    ("find ~ -type f -size +100M", "files bigger than 100 MB"),
    ("ncdu ~", "browse and delete interactively"),
    ("df -h", "how full each disk is"),
  ]),
  ("Search inside files", "grep-search-text-in-files", [
    ("grep -i 'text' file", "search one file, any case"),
    ("grep -rn 'text' .", "search a folder, with line numbers"),
    ("grep -rl 'text' .", "only the file names"),
    ("grep -v '^#' app.conf", "hide comment lines"),
    ("grep -A 1 'error' app.log", "show the line after each match"),
  ]),
  ("Stop a frozen program", "kill-frozen-program-linux", [
    ("pgrep -a name", "find its process ID"),
    ("kill PID", "ask it to quit"),
    ("pkill name", "quit every match by name"),
    ("kill -9 PID", "force quit (last resort)"),
  ]),
  ("Fix \"Permission denied\"", "fix-permission-denied-linux", [
    ("chmod +x script.sh", "make a script runnable"),
    ("./script.sh", "run a script in this folder"),
    ("bash /media/usb/script.sh", "run from a noexec drive"),
    ("echo text | sudo tee /etc/file", "write a system file"),
  ]),
  ("Fix \"No space left on device\"", "fix-no-space-left-on-device", [
    ("df -h", "is the disk really full?"),
    ("df -i", "out of inodes?"),
    ("sudo lsof +L1", "deleted files still held open"),
    ("sudo apt clean", "clear downloaded packages"),
  ]),
  ("Install software (apt)", "install-software-ubuntu-apt", [
    ("sudo apt update", "refresh the package list first"),
    ("apt search name", "find the exact package name"),
    ("sudo apt install name", "install"),
    ("sudo apt install ./file.deb", "install a downloaded .deb"),
    ("sudo apt upgrade", "update everything"),
    ("sudo apt remove name", "uninstall"),
  ]),
]
WIN = [("dir", "ls -l"), ("type", "cat"), ("copy", "cp"), ("move / ren", "mv"), ("del", "rm"), ("findstr", "grep"),
       ("fc", "diff"), ("cls", "clear"), ("where", "which"), ("ipconfig", "ip a"), ("tasklist", "ps aux"), ("taskkill", "pkill")]


def section(title, slug, rows):
    trs = "".join(f'<tr><td class="cmd">{e(c)}</td><td>{e(d)}</td></tr>' for c, d in rows)
    return (f'<section><h2>{e(title)}</h2><table>{trs}</table>'
            f'<p class="more">fossnoobs.com/blog/{slug}</p></section>')


def doc():
    half = (len(WIN) + 1) // 2
    col = lambda rows: "<table>" + "".join(f'<tr><td class="old">{e(a)}</td><td class="cmd">{e(b)}</td></tr>' for a, b in rows) + "</table>"
    win = f'<div class="cols">{col(WIN[:half])}{col(WIN[half:])}</div>'
    secs = [section(*s) for s in SECTIONS]
    page1, page2 = "".join(secs[:4]), "".join(secs[4:])
    head = (f'<header><div>{svg_inline(lockup, "light", 0.42)}</div>'
            f'<div class="tag">LINUX CHEAT SHEET · every command tested on Ubuntu 24.04</div></header>')
    foot = '<footer>fossnoobs.com · tested Linux how-tos · free to share, unchanged</footer>'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
{FONT_CSS}
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: 'Plex Sans'; color: {C['ink']}; }}
.page {{ width: 210mm; height: 297mm; padding: 14mm 14mm 12mm; background: {C['face']}; position: relative; page-break-after: always; }}
header {{ display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid {C['desk']}; padding-bottom: 5mm; margin-bottom: 5mm; }}
.tag {{ white-space: nowrap; font-family: 'Plex Mono'; font-size: 8.5pt; font-weight: 600; color: {C['green_s']}; }}
section {{ margin-bottom: 4.5mm; break-inside: avoid; }}
h2 {{ font-family: 'Plex Mono'; font-size: 12.5pt; margin: 0 0 2.5mm; }}
table {{ width: 100%; border-collapse: separate; border-spacing: 0 1.2mm; }}
td {{ font-size: 10pt; vertical-align: middle; }}
td.cmd {{ font-family: 'Plex Mono'; font-weight: 600; background: #0F172A; color: #E2E8F0; border-radius: 4px; padding: 1.3mm 3mm; width: 58%; }}
td.cmd::before {{ content: "$ "; color: #4ADE80; }}
td:not(.cmd) {{ padding-left: 4mm; color: #334155; }}
td.old {{ font-family: 'Plex Mono'; color: #B91C1C; text-decoration: line-through; width: 30%; padding-left: 0; }}
.more {{ font-family: 'Plex Mono'; font-size: 8pt; color: #64748B; margin: 1mm 0 0; }}
.win h2 {{ margin-top: 2mm; }}
.win td.cmd {{ width: auto; }}
.cols {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }}
footer {{ position: absolute; left: 14mm; right: 14mm; bottom: 9mm; font-family: 'Plex Mono'; font-size: 8pt; color: #64748B; border-top: 2px solid {C['desk']}; padding-top: 3mm; }}
</style></head><body>
<div class="page">{head}{page1}{foot}</div>
<div class="page">{head}{page2}<section class="win"><h2>Coming from Windows?</h2>{win}
<p class="more">fossnoobs.com/blog/windows-commands-linux-equivalents</p></section>{foot}</div>
</body></html>"""


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    tmp = pathlib.Path("/tmp/fn-cheatsheet.html")
    tmp.write_text(doc())
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None)
        pg = b.new_page()
        pg.goto(tmp.as_uri())
        pg.evaluate("document.fonts.ready")
        pg.pdf(path=str(OUT), format="A4", print_background=True, prefer_css_page_size=True)
        b.close()
    print(OUT)
