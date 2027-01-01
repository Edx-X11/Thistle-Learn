#!/bin/sh
# Builds every download into dist/. Needs Go, zip and tar.   tools/build.sh [only one, such as darwin-arm64]
set -e; cd "$(dirname "$0")/.."; v=$(cat VERSION); mkdir -p dist build
for t in windows-amd64 windows-arm64 darwin-arm64 darwin-amd64 linux-amd64 linux-arm64 freebsd-amd64; do
  [ -z "$1" ] || [ "$1" = "$t" ] || continue; os=${t%-*} arch=${t#*-}; d="build/$t"; rm -rf "$d"; mkdir -p "$d"; x=""; w=""; [ $os = windows ] && x=.exe w="-H windowsgui"
  CGO_ENABLED=0 GOOS=$os GOARCH=$arch go build -trimpath -ldflags "-s -w $w -X main.version=$v" -o "$d/thistle-learn$x" ./cmd/thistle-learn
  case $os in
    darwin) a="$d/Thistle Learn.app/Contents"; mkdir -p "$a/MacOS" "$a/Resources"; mv "$d/thistle-learn" "$a/MacOS/"; sed "s/VERSION/$v/g" packaging/Info.plist > "$a/Info.plist"; cp packaging/icon.icns "$a/Resources/"; (cd "$d" && rm -f "../../dist/Thistle-Learn-$v-mac-$arch.zip" && zip -qry "../../dist/Thistle-Learn-$v-mac-$arch.zip" "Thistle Learn.app");;
    windows) (cd "$d" && mv thistle-learn.exe "Thistle Learn.exe" && rm -f "../../dist/Thistle-Learn-$v-windows-$arch.zip" && zip -q "../../dist/Thistle-Learn-$v-windows-$arch.zip" "Thistle Learn.exe");;
    *) cp packaging/thistle-learn.desktop packaging/install.sh web/icon.svg "$d/"; tar -czf "dist/Thistle-Learn-$v-$os-$arch.tar.gz" -C "$d" thistle-learn thistle-learn.desktop install.sh icon.svg;;
  esac; echo "$t"
done
