// src/electron/main.ts
import { app, BrowserWindow } from 'electron';
import { isDev } from './utils.js';
function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  if (isDev()) {
    win.loadURL('http://localhost:5173/');
  } else {
    win.loadFile('C:/Users/shapp/Desktop/App-electron/dist-react/index.html');
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
