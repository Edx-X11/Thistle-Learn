#!/bin/bash
# Tries Thistle Learn on a simulated iPhone: mobile/ios/try.sh ThistleLearn.app
set -euxo pipefail
app=$1 bid=xyz.etworks.thistlelearn; mkdir -p screens
id=$(xcrun simctl list devices available -j | python3 -c 'import json,sys; d=json.load(sys.stdin)["devices"]; print([x["udid"] for k in sorted(d) if "iOS" in k for x in d[k] if x["name"].startswith("iPhone")][-1])')
xcrun simctl boot "$id" || true
xcrun simctl bootstatus "$id" -b
xcrun simctl install "$id" "$app"
xcrun simctl launch "$id" $bid --try
docs="$(xcrun simctl get_app_container "$id" $bid data)/Documents"
r=; for i in $(seq 40); do sleep 3; r=$(cat "$docs/result.txt" 2>/dev/null || true); [ -z "$r" ] || break; done
echo "$r"; xcrun simctl io "$id" screenshot screens/tried.png
[ -n "$r" ] || { xcrun simctl spawn "$id" log show --last 3m --predicate 'process == "ThistleLearn"' | tail -60; exit 1; }
case $r in *NOT*) exit 1 ;; esac
xcrun simctl terminate "$id" $bid; xcrun simctl launch "$id" $bid; sleep 7; xcrun simctl io "$id" screenshot screens/home.png
