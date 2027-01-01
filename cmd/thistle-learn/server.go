package main

import (
	"encoding/json"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

const policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'"

type server struct {
	dir  string
	mu   sync.Mutex
	last time.Time
	app  http.Handler
}

func newServer(dir string) *server {
	return &server{dir: dir, last: time.Now(), app: http.FileServerFS(files)}
}

func (s *server) idle() time.Duration {
	s.mu.Lock()
	defer s.mu.Unlock()
	return time.Since(s.last)
}

func (s *server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	// Only this computer's own browser gets in, under this exact name: a website can't reach it by pointing its own name here.
	if r.Host != address {
		http.Error(w, "no", http.StatusForbidden)
		return
	}
	s.mu.Lock()
	s.last = time.Now()
	s.mu.Unlock()
	h := w.Header()
	h.Set("Content-Security-Policy", policy)
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("Referrer-Policy", "no-referrer")
	h.Set("Cross-Origin-Resource-Policy", "same-origin")
	h.Set("Cache-Control", "no-cache")
	switch r.URL.Path {
	case "/api/hello":
		io.WriteString(w, "Thistle Learn")
	case "/program.js":
		h.Set("Content-Type", "text/javascript")
		io.WriteString(w, "globalThis.THISTLE_PROGRAM = true;\nsetInterval(() => fetch('api/hello').catch(() => {}), 45000);\n")
	case "/api/progress":
		// Pages elsewhere can't add this header without being asked about first, and the answer to that is no.
		if r.Header.Get("X-Thistle-Learn") != "1" {
			http.Error(w, "no", http.StatusForbidden)
			return
		}
		s.progress(w, r)
	case "/", "/index.html":
		b, err := files.ReadFile("index.html")
		if err != nil {
			http.Error(w, err.Error(), 500)
			return
		}
		h.Set("Content-Type", "text/html; charset=utf-8")
		io.WriteString(w, strings.Replace(string(b), `<script src="store.js">`, `<script src="program.js"></script><script src="store.js">`, 1))
	case "/embed.go":
		http.NotFound(w, r)
	default:
		s.app.ServeHTTP(w, r)
	}
}

func (s *server) progress(w http.ResponseWriter, r *http.Request) {
	s.mu.Lock()
	defer s.mu.Unlock()
	f := filepath.Join(s.dir, "progress.json")
	switch r.Method {
	case http.MethodGet:
		b, err := os.ReadFile(f)
		if err != nil && !os.IsNotExist(err) {
			http.Error(w, err.Error(), 500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(b)
	case http.MethodPut:
		b, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 64<<20))
		if err != nil || !json.Valid(b) || len(b) == 0 || b[0] != '{' {
			http.Error(w, "that isn't progress", 400)
			return
		}
		if err := write(f, b); err != nil {
			http.Error(w, err.Error(), 500)
		}
	default:
		http.Error(w, "no", http.StatusMethodNotAllowed)
	}
}

// write swaps the new file in whole, so a crash can't leave half of one. The one before is kept as progress.old.json.
func write(f string, b []byte) error {
	if err := os.MkdirAll(filepath.Dir(f), 0o700); err != nil {
		return err
	}
	t := f + ".new"
	if err := os.WriteFile(t, b, 0o600); err != nil {
		return err
	}
	if old, err := os.ReadFile(f); err == nil {
		os.WriteFile(strings.TrimSuffix(f, ".json")+".old.json", old, 0o600)
	}
	return os.Rename(t, f)
}
