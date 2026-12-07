const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('folio', {
  setFullscreen: on => ipcRenderer.send('fullscreen', !!on),
  onOpenFile: cb => ipcRenderer.on('open-file', (_e, file) => cb(file)),
  onLeftFullscreen: cb => ipcRenderer.on('left-fullscreen', () => cb())
});
