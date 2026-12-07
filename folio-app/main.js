const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const fs = require('fs');
const path = require('path');

let win = null;
let pendingFile = null;

function pdfFromArgs(argv) {
  return argv.slice(1).find(a => /\.pdf$/i.test(a) && fs.existsSync(a)) || null;
}

function sendFile(file) {
  if (!win) return;
  try {
    const data = fs.readFileSync(file);
    win.webContents.send('open-file', { name: path.basename(file), size: data.length, data });
  } catch (e) {
    console.error('Could not read', file, e);
  }
}

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 480,
    minHeight: 360,
    show: false,
    title: 'Folio',
    backgroundColor: '#0e0e10',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      spellcheck: false
    }
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  win.once('ready-to-show', () => {
    if (pendingFile) win.setFullScreen(true);
    win.show();
  });

  win.webContents.on('did-finish-load', () => {
    if (pendingFile) { sendFile(pendingFile); pendingFile = null; }
  });

  win.on('leave-full-screen', () => win.webContents.send('left-fullscreen'));

  // Never navigate away or open new windows (e.g. a dropped file or a link inside a PDF).
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  win.on('closed', () => { win = null; });
}

ipcMain.on('fullscreen', (_e, on) => {
  if (win) win.setFullScreen(!!on);
});

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  // Opening another PDF while Folio is running reuses the same window.
  app.on('second-instance', (_e, argv) => {
    const file = pdfFromArgs(argv);
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
    if (file) { win.setFullScreen(true); sendFile(file); }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    pendingFile = pdfFromArgs(process.argv);
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
