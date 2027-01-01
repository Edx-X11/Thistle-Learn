#!/bin/bash
# Tries Thistle Learn on a running emulator: mobile/android/try.sh REAL.apk TRY.apk
set -euxo pipefail
real=$1 try=$2 id=xyz.etworks.thistlelearn; mkdir -p screens
shot() { adb exec-out screencap -p > "screens/$1.png"; }
trouble() { adb logcat -d | grep -iE 'ThistleLearn|AndroidRuntime|chromium' | tail -60; shot trouble; exit 1; }
words() { adb shell rm -f /sdcard/ui.xml; adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true; adb shell cat /sdcard/ui.xml 2>/dev/null || true; }
sees() { local w i; for i in 1 2 3 4 5 6; do w=$(words); case $w in *"$1"*) return 0 ;; esac; sleep 3; done; return 1; }
tap() {
  local b= i x y X Y
  for i in 1 2 3 4 5 6; do
    b=$(words | grep -oE "(text|content-desc)=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -v 'bounds="\[0,0\]\[0,0\]"' | grep -oE '[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+' | head -1 || true)
    [ -z "$b" ] || break; sleep 3
  done
  [ -n "$b" ] || { echo "no '$1' to tap"; trouble; }
  IFS=',][' read -r x y _ X Y <<< "$b"; adb shell input tap $(( (x + X) / 2 )) $(( (y + Y) / 2 )); sleep 3
}
adb shell settings put global hide_error_dialogs 1

# from the inside
adb install -r "$try"; adb logcat -c
adb shell am start -W -n $id/.MainActivity --ez try true
r=; for i in $(seq 40); do sleep 3; r=$(adb shell run-as $id cat files/result.txt 2>/dev/null || true); [ -z "$r" ] || break; done
echo "$r"; [ -n "$r" ] || trouble
case $r in *NOT*) trouble ;; esac
shot tried; adb uninstall $id

# the real one, by hand
adb install "$real"; adb logcat -c
adb shell am start -W -n $id/.MainActivity; 
sees "Das Alphabet" || trouble; shot home
tap "[^\"]*Start here"; sees "Add all to review" || trouble; tap "Add all to review"; shot words; sees "added" || trouble
adb shell input keyevent BACK; sleep 2; sees "Das Alphabet" || trouble
# stopped and started, the words are still waiting: the number is on the Review button
sleep 2; adb shell am force-stop $id; adb shell am start -W -n $id/.MainActivity; sleep 5; sees "Review 14 words" || trouble; shot again
# the reminder asks first, and then really is set
tap "Plan"; adb shell input swipe 500 1800 500 300; sleep 1; adb shell input swipe 500 1800 500 300; sleep 1; adb shell input swipe 500 1800 500 300; sleep 2; shot plan
tap "Remind me"; shot asks; tap "Allow"; shot set; sees "Turn it off" || trouble
adb shell dumpsys alarm | grep $id || trouble
# what the alarm does, sent by hand; only root may
adb root; adb wait-for-device; sleep 3; adb shell am broadcast -a remind -n $id/.Reminder; sleep 2
adb shell dumpsys notification --noredact | grep "Time for your words" || trouble
adb shell cmd statusbar expand-notifications; sleep 2; shot bar
if adb logcat -d | grep "ANR in $id"; then trouble; fi
if adb logcat -d | grep -A3 'FATAL EXCEPTION' | grep "Process: $id"; then trouble; fi
