<p align="center">
  <img src="docs/icon.png" width="110" alt="Folio icon">
</p>

<h1 align="center">Folio</h1>

<p align="center">
  A quiet fullscreen PDF reader with real 3D page turns, smooth zoom and eye-protection modes.<br>
  Open a PDF and you get the book and nothing else. Press <kbd>Esc</kbd> to close it.
</p>

<p align="center">
  <a href="https://github.com/Gxmi2006/folio-pdf-reader/releases/latest"><b>Download for Windows</b></a>
  &nbsp;·&nbsp; <a href="#features">Features</a>
  &nbsp;·&nbsp; <a href="#shortcuts">Shortcuts</a>
  &nbsp;·&nbsp; <a href="#build-it-yourself">Build it</a>
</p>

<p align="center">
  <img src="docs/page-turn.png" width="780" alt="A page mid-turn in two-page view">
</p>

## Features

**Reading**
- Fullscreen with only the pages on screen. The controls stay hidden until you move the mouse to the bottom edge.
- Two-page book view with the cover on its own, or one page at a time. Landscape PDFs start in one-page view.
- Remembers your page in every book, and your settings, even after a restart.
- Handles password-protected PDFs.

**Page turning**
- Real 3D page flip with shading on the turning page and the page underneath.
- Click either side, use the arrow keys or the mouse wheel, or grab a page and drag it like paper. Let go part way and it either finishes turning or settles back.
- Jump anywhere with the slider, or press <kbd>G</kbd> and type a page number.

**Zoom**
- <kbd>+</kbd> and <kbd>-</kbd>, <kbd>Ctrl</kbd> + wheel, or pinch on a touchscreen. Pages are redrawn sharp at every zoom level.
- Drag to move around. Pages still turn while zoomed in: click the sides, or scroll past the bottom of a page.

**Eye protection** (press <kbd>E</kbd> to cycle)
- **Warm**: an amber tint with an adjustable warmth slider.
- **Night**: dark pages with light text.
- A brightness slider works in every mode.

<p align="center">
  <img src="docs/home.png" width="48%" alt="Home screen">
  <img src="docs/zoomed.png" width="48%" alt="Zoomed in">
</p>

## Install

### Windows app (recommended)

1. Download `Folio.Setup.1.0.0.exe` from the [latest release](https://github.com/Gxmi2006/folio-pdf-reader/releases/latest).
2. Run it. Windows may show a blue "Windows protected your PC" box because the app is not signed with a paid certificate. Click **More info**, then **Run anyway**.
3. To open PDFs in Folio when you double-click them: right-click a PDF, choose **Open with**, **Choose another app**, pick **Folio** and tick **Always**.

It works fully offline and your PDFs never leave your computer.

### Browser version

Open `Folio Reader.html` in Chrome or Edge. It loads the PDF engine from the internet the first time, so it needs a connection. The desktop app does not.

## Shortcuts

| Key | Action |
| --- | --- |
| <kbd>→</kbd> <kbd>Space</kbd> <kbd>PgDn</kbd> | Next page |
| <kbd>←</kbd> <kbd>Shift</kbd>+<kbd>Space</kbd> <kbd>PgUp</kbd> | Previous page |
| <kbd>Home</kbd> <kbd>End</kbd> | First page, last page |
| <kbd>G</kbd> | Go to a page number |
| <kbd>+</kbd> <kbd>-</kbd> <kbd>0</kbd> | Zoom in, zoom out, reset |
| <kbd>M</kbd> | One page or two-page book view |
| <kbd>E</kbd> | Eye protection: normal, warm, night |
| <kbd>[</kbd> <kbd>]</kbd> | Darker, brighter |
| <kbd>H</kbd> | Show or hide the shortcut list |
| <kbd>Esc</kbd> | Leave fullscreen and close the book |

Mouse wheel turns pages, or scrolls when zoomed in. Dragging a page turns it by hand.

## Build it yourself

You need [Node.js](https://nodejs.org) 18 or newer.

```powershell
cd folio-app
npm install
npm start          # run the app
npm run dist       # build the installer into folio-app/dist/
```

### Project layout

```
Folio Reader.html        Browser version (single file)
folio-app/
  main.js                Electron main process: window, fullscreen, opening PDFs
  preload.js             Safe bridge between the app and the page
  app/index.html         The reader itself
  app/vendor/            Bundled PDF.js engine (no internet needed)
  build/icon.png         App icon
docs/                    Screenshots for this page
```

## Notes

- Built with [Electron](https://www.electronjs.org) and [PDF.js](https://mozilla.github.io/pdf.js/).
- Reading position is stored per book (file name, size and page count). Renaming a file starts it from page 1 again.
- Windows only for now. There is no Mac or Linux build.
