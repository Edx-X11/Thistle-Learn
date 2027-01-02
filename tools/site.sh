#!/bin/sh
# Puts the website together in build/site: the front page, and the app itself under app/
set -e; cd "$(dirname "$0")/.."; o=build/site; rm -rf $o; mkdir -p $o/app; cp site/* docs/*.png web/icon.svg $o/; cp -R web/fonts $o/; cp -R web/*.html web/*.css web/*.js web/*.svg web/*.png web/*.webmanifest web/books web/rbis web/py web/java web/fonts $o/app/
csp="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; form-action 'none'; base-uri 'none'"
sed -i.b "s|<meta charset=\"utf-8\">|&<meta http-equiv=\"Content-Security-Policy\" content=\"$csp\"><meta name=\"referrer\" content=\"no-referrer\">|" $o/app/index.html; sed -i.b "s/VERSION/$(cat VERSION)/" $o/app/sw.js; rm $o/app/*.b
echo $o
