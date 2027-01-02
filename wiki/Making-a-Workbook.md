# Making a workbook

A book is one JavaScript file in `web/books` with data in it. Look at [`german.js`](https://github.com/Edx-X11/Thistle-Learn/blob/main/web/books/german.js) for a language and [`rbiscript.js`](https://github.com/Edx-X11/Thistle-Learn/blob/main/web/books/rbiscript.js) for code.

```js
(window.BOOKS ??= []).push({
  id: 'french', name: 'French', title: 'French for the first time', lang: 'fr',
  keys: ['é', 'è', 'ç'],
  levels: [['A1', 'First conversations']],
  check: ['I covered everything the task asked for'],
  along: {},
  units: [ /* chapters */ ]
});
```

## A chapter

| Key | What it is |
|---|---|
| `id` | Short and never used elsewhere, such as `fr-1`. Don't change it later: people's progress hangs on it |
| `lv`, `t`, `en`, `can` | Level, title, the title in English, what you can do afterwards |
| `g` | The explanation: `[title, [paragraphs], [table rows]]`. HTML is allowed |
| `w` | Words, one per line: `word\|meaning` |
| `d` | Gaps, one per line: `Je {suis} ici.\|I am here.` Use `/` between answers that are both right |
| `o` | Sentences to translate and put in order: `French\|English` |
| `r` | A text: `{t, x, q}`, with questions as `[question, [three options], index of the right one]` |
| `say`, `m` | The writing task, and a good answer |
| `talk` | A scene for a conversation |

A code book has `code: true`. Its gaps are marked `«like this»`, and it has these instead of `o`, `r`, `say` and `m`:

| Key | What it is |
|---|---|
| `ex` | A script to run and change |
| `pr` | Scripts for "What does it print?" The answers are worked out by running them |
| `k` | Tasks: `[what to do, where to start, a solution, a pattern the script must match or null]` |

## Then

1. Add the file to `web/index.html` and to `FILES` in `web/sw.js`.
2. Give each level a colour in `web/app.css`, such as `--A1`.
3. Run `node tests/books.mjs`. It says what's missing and runs every script.

Level names and colours are shared between books. German and English work today. Another language needs an entry in `LANG` at the top of `app.js`, with its voice, its numbers and a few prompts. In a book that explains a language in itself, like [`english.js`](https://github.com/Edx-X11/Thistle-Learn/blob/main/web/books/english.js), `o` holds the sentence and what to do to get there. It can run RBIScript, and with `run: 'python'` in the book also Python ([`python.js`](https://github.com/Edx-X11/Thistle-Learn/blob/main/web/books/python.js) is an example).

Write your own texts and exercises. Don't copy them out of a textbook or a course.
