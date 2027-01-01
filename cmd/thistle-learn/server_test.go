package main

import (
	"net/http/httptest"
	"strings"
	"testing"
)

func TestServer(t *testing.T) {
	s := newServer(t.TempDir())
	ask := func(method, path, host, body string, own bool) (int, string) {
		r := httptest.NewRequest(method, "http://"+host+path, strings.NewReader(body))
		if own {
			r.Header.Set("X-Thistle-Learn", "1")
		}
		w := httptest.NewRecorder()
		s.ServeHTTP(w, r)
		return w.Code, w.Body.String()
	}
	for _, c := range []struct {
		name, method, path, host, body string
		own                            bool
		code                           int
		has                            string
	}{
		{"the app", "GET", "/", address, "", false, 200, "program.js"},
		{"a book", "GET", "/books/german.js", address, "", false, 200, "Das Alphabet"},
		{"under another name", "GET", "/", "evil.example", "", false, 403, ""},
		{"progress without the header", "GET", "/api/progress", address, "", false, 403, ""},
		{"no progress yet", "GET", "/api/progress", address, "", true, 200, ""},
		{"not progress", "PUT", "/api/progress", address, "[1]", true, 400, ""},
		{"saving", "PUT", "/api/progress", address, `{"e":0}`, true, 200, ""},
		{"saved", "GET", "/api/progress", address, "", true, 200, `{"e":0}`},
		{"another way in", "POST", "/api/progress", address, `{}`, true, 405, ""},
	} {
		if code, body := ask(c.method, c.path, c.host, c.body, c.own); code != c.code || !strings.Contains(body, c.has) {
			t.Errorf("%s: %d %.80q", c.name, code, body)
		}
	}
}
