<p align="center"><img src="docs/icon.png" alt="Thistle Learn icon" width="96"></p>

<h1 align="center">Thistle Learn</h1>

<p align="center"><b>Do the work first. Then look at the answers.</b><br>
Workbooks for languages and programming: German from zero to B2, English from zero to C2, Python, Java and RBIScript.<br>
Themed with <a href="https://github.com/Edx-X11/E_DX-Rose">E_DX Rose</a>, and part of the <a href="https://github.com/Edx-X11/Thistle">Thistle</a> family.</p>

<p align="center"><a href="https://edx-x11.github.io/Thistle-Learn/app/">Open your workbook</a> · <a href="https://github.com/Edx-X11/Thistle-Learn/releases/latest">Downloads</a> · <a href="https://github.com/Edx-X11/Thistle-Learn/wiki">Guide</a></p>

<p align="center"><img src="docs/home.png" alt="The German workbook, with its chapters drawn as an underground line" width="820"></p>

## How a chapter goes

1. **Learn.** A short explanation with examples, the words, and a text to read and hear.
2. **Warm up.** Quick rounds with the answer straight away.
3. **Do the page.** Words, gaps, sentences, questions and a text of your own. No marking while you work.
4. **Hand it in and compare.** Your answers sit beside the right ones. Texts get a good example and a checklist.
5. **Put it right.** What you missed comes back in a later chapter.
6. **Keep it.** Every page goes into your folder with its date.

| | |
|---|---|
| <img src="docs/workbook.png" alt="Answers compared side by side"> | <img src="docs/writing.png" alt="A text next to a model answer"> |
| **Comparing** a page | **Your text** beside a good one |
| <img src="docs/rbiscript.png" alt="A script and what it printed"> | <img src="docs/library.png" alt="The library"> |
| **RBIScript** that runs on the page | **The Library**, by level |

## What's in it

- **German:** 40 chapters. The basics come first: sounds, numbers, prices, coffee, the clock. Then A1, A2, B1 and B2, with 14 longer writing tasks and a daily diary.
- **English:** 35 chapters from A0 to C2, explained in English, so it works for anybody. The first words have pictures. The last two levels are about style and argument, for native speakers as well. With 14 writing tasks.
- **Python:** 18 chapters, from printing a line to classes, files, generators and a small project.
- **Java:** 18 chapters, from printing a line to classes, interfaces, records, exceptions and streams. Mistakes are found before the program runs, in the words of the real compiler.
- **RBIScript:** 18 chapters, from printing a line to a small game.
- **Your own documents.** Hand in work written in EDX Quill, Word or LibreOffice. [Which files](wiki/Your-Own-Documents.md)
- **Review.** Words come back after 1, 3, 7, 16, 35 and 90 days. Add your own, and trade decks with Anki.
- **Trainers** for numbers, prices and the clock, and dictation.
- **Library.** 102 good places to learn German and 28 for English, by level and kind.
- **Make a workbook** of your own in one file. [How](wiki/Making-a-Workbook.md)

## Good to know

- **641 core words are in the German book.** B2 needs several thousand, so read a lot and add your own.
- **No teacher has checked the German or the English yet.** Found a mistake? [Open an issue](https://github.com/Edx-X11/Thistle-Learn/issues).
- **It can't judge free writing.** You compare it yourself with a good answer. There are usually many right ones.
- **Listening uses your device's own voices.** Without one, the words show as text.
- **RBIScript here is the browser version**, so lessons about files and commands aren't in the book. Every script in the book was also run with the real RBIScript, with the same result.
- **Python here is a small one of our own**, with the core of the language plus math, random, json and collections. The tests compare it with the real Python, script by script. For your own programs, get the full one from [python.org](https://www.python.org/).
- **Java here is a small one of our own, too**, without files, threads or a keyboard. The tests run 251 programs with it and with a real Java 21, and both have to print the same and find mistakes in the same line. In one thing it's stricter: it turns down `==` between two texts, which real Java allows and beginners trip over.

## Where it runs

| System | How |
|---|---|
| Android 8+ | The app: the `.apk` from [Releases](https://github.com/Edx-X11/Thistle-Learn/releases/latest) |
| iPhone and iPad, iOS 15+ | The app: the `.ipa`, installed with AltStore or Sideloadly. [How](wiki/Phone-Apps.md) |
| Anything with a browser | The [web version](https://edx-x11.github.io/Thistle-Learn/app/). Add it to your home screen and it works offline |
| Windows 10 and 11, macOS 12+, Linux, FreeBSD | The program. It opens as its own window in Chrome, Edge, Brave or Chromium, or as a tab in your usual browser, and keeps your progress in a file |

The tests run on Linux with Chromium. The program is also built and its server tested on Windows and macOS. The phone apps are used by a script on an Android 14 emulator and an iPhone simulator, and haven't been tried on real phones yet.

## Build it

You need [Go](https://go.dev/) 1.24 or newer. There are no other dependencies.

```sh
go build ./cmd/thistle-learn && ./thistle-learn
```

`tools/build.sh` makes every download and `tools/site.sh` the website. `node tests/books.mjs` checks the books and runs every script in them, and `python3 tests/ui.py` does all 129 pages in a browser. `python3 tests/java.py` compares our Java with the real one, and `python3 tests/python.py` our Python with yours. `mobile/android/build.sh` and `mobile/ios/build.sh` make the phone apps with the Android SDK and Xcode alone.

## The guide

[Getting started](wiki/Getting-Started.md) · [Phone apps](wiki/Phone-Apps.md) · [The workbook](wiki/The-Workbook.md) · [Your own documents](wiki/Your-Own-Documents.md) · [Review and Anki](wiki/Review-and-Anki.md) · [Learning German to B2](wiki/Learning-German.md) · [Making a workbook](wiki/Making-a-Workbook.md) · [Privacy](wiki/Privacy.md) · [When something goes wrong](wiki/Troubleshooting.md) · [Roadmap](wiki/Roadmap.md)

## Licence

[MPL 2.0](LICENSE), like Thistle. The RBIScript engine in `web/rbis` is Thistle's. The fonts are under the OFL. Made by [Maddie/Matta (E_DX)](https://maddie.etworks.xyz/) for RBIndustries.
