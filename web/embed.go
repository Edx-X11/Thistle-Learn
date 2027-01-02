// Package web holds the app itself, so the program is one file.
package web

import "embed"

//go:embed *.html *.css *.js *.svg *.png *.webmanifest books rbis py java fonts
var Files embed.FS
