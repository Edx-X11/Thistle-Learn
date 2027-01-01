#!/bin/sh
# Installs Thistle Learn for you alone: no root needed. Run it from the unpacked folder. ./install.sh --remove takes it away again.
set -e; cd "$(dirname "$0")"; b="$HOME/.local/bin" a="$HOME/.local/share/applications" i="$HOME/.local/share/icons/hicolor/scalable/apps"
if [ "$1" = --remove ]; then rm -f "$b/thistle-learn" "$a/thistle-learn.desktop" "$i/thistle-learn.svg"; echo "Removed. Your progress is still in ~/.config/Thistle Learn"; exit; fi
mkdir -p "$b" "$a" "$i"; cp thistle-learn "$b/"; chmod +x "$b/thistle-learn"; sed "s|^Exec=thistle-learn|Exec=$b/thistle-learn|" thistle-learn.desktop > "$a/thistle-learn.desktop"; cp icon.svg "$i/thistle-learn.svg"
command -v update-desktop-database >/dev/null && update-desktop-database "$a" || true
echo "Installed. Look for Thistle Learn in your menu, or run $b/thistle-learn"
