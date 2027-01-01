// Thistle Learn for computers. It serves the app to this computer only, opens it in a window, and keeps progress in a file.
package main

import (
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"strings"
	"syscall"
	"time"

	"github.com/Edx-X11/Thistle-Learn/web"
)

var version = "dev"

const help = `Thistle Learn %s

  thistle-learn              open your books
  thistle-learn --tab        open them in an ordinary browser tab
  thistle-learn --serve      don't open anything, just print the address
  thistle-learn --folder X   keep progress in folder X
  thistle-learn --version

Your progress is in %s
`

// The address stays the same, so the browser's own copy of your progress is found again.
const address = "127.0.0.1:47115"

func main() {
	if err := run(os.Args[1:]); err != nil {
		complain(err)
		os.Exit(1)
	}
}

func run(args []string) error {
	serve, tab := false, false
	base, err := os.UserConfigDir()
	dir := filepath.Join(base, "Thistle Learn")
	for i := 0; i < len(args); i++ {
		switch a := args[i]; {
		case a == "--serve":
			serve = true
		case a == "--tab":
			tab = true
		case a == "--version":
			fmt.Println("Thistle Learn " + version)
			return nil
		case a == "--help" || a == "-h":
			fmt.Printf(help, version, dir)
			return nil
		case a == "--folder" && i+1 < len(args):
			i++
			dir, err = filepath.Abs(args[i])
		case strings.HasPrefix(a, "-psn_"): // Finder adds this on some Macs
		default:
			return fmt.Errorf("%q isn't something Thistle Learn knows. Try --help", a)
		}
	}
	if err != nil {
		return err
	}
	u := "http://" + address + "/"
	l, err := net.Listen("tcp", address)
	if err != nil { // most likely it's open already
		if !alreadyOpen(u) {
			return errors.New("another program is using the address Thistle Learn needs (" + address + ")")
		}
		if serve {
			fmt.Println(u)
			return nil
		}
		return window(u, tab)
	}
	s := newServer(dir)
	srv := &http.Server{Handler: s, ReadHeaderTimeout: 10 * time.Second}
	go srv.Serve(l)
	if serve {
		fmt.Println(u)
	} else if err := window(u, tab); err != nil {
		return err
	}
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)
	for t := time.NewTicker(30 * time.Second); ; {
		select {
		case <-stop:
			return nil
		case <-t.C:
			if !serve && s.idle() > 3*time.Minute { // the window was closed
				return nil
			}
		}
	}
}

func alreadyOpen(u string) bool {
	c := &http.Client{Timeout: 3 * time.Second, Transport: &http.Transport{Proxy: nil}}
	r, err := c.Get(u + "api/hello")
	if err != nil {
		return false
	}
	defer r.Body.Close()
	b, _ := io.ReadAll(io.LimitReader(r.Body, 100))
	return string(b) == "Thistle Learn"
}

var files = web.Files
