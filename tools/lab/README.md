# lab: how the how-tos are tested

Every command in a fossnoobs how-to is run on a clean Ubuntu system before it's published, and the output in the
article is pasted from that run. This folder is the harness that does it.

- `lab <script>`: runs a script's commands as an ordinary user (`noob`) in a clean Ubuntu 24.04 chroot
  (`/srv/noble`, built with `debootstrap`), with its own hostname, process and mount namespaces, inside a real
  pseudo-terminal, and prints the transcript a reader would see. `drive.py` types each command after the prompt
  returns; `clean.py` turns terminal output into the final screen text.
- `p1`…`p9`, `p-extra`: the test scripts for the nine posts published on 30 Nov 2026 (`#!` lines are hidden setup).
- `transcripts/`: their real output.
- `verify.py <posts…>`: fails if any line inside an article's ```text block isn't in a transcript.
- `make_specs.py`: builds each post's `*.images.json`, cutting terminal images from the transcripts.

Build the chroot once (needs root):
```bash
sudo debootstrap --variant=minbase --components=main,universe \
  --include=less,nano,ncdu,tree,psmisc,lsof,iproute2,iputils-ping,file,curl,ca-certificates,gnupg,procps,sudo,whiptail,apt-utils \
  noble /srv/noble http://archive.ubuntu.com/ubuntu/
```
