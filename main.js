const { app, BrowserWindow } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8888;

function startLocalServer() {
  http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    const filePath = url === '/app.js'
      ? path.join(__dirname, 'app.js')
      : path.join(__dirname, 'index.html');

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': filePath.endsWith('.js') ? 'application/javascript' : 'text/html',
      });
      res.end(data);
    });
  }).listen(PORT, '127.0.0.1');
}

function createWindow() {
  const win = new BrowserWindow({
    width: 440,
    height: 760,
    minWidth: 280,
    minHeight: 280,
    frame: false,
    resizable: true,
    backgroundColor: '#0a0a0a',
    title: 'Now Playing',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Thin drag strip along the very top edge only, so the window can be moved
  // without covering the settings/lyrics buttons or any interactive controls.
  win.webContents.on('did-finish-load', () => {
    win.webContents.insertCSS(`
      body::before {
        content: '';
        position: fixed; top: 0; left: 0; right: 0; height: 10px;
        -webkit-app-region: drag; z-index: 999;
      }
    `);
  });

  win.loadURL(`http://127.0.0.1:${PORT}/`);
}

app.whenReady().then(() => {
  startLocalServer();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
