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
    width: 420,
    height: 720,
    minWidth: 320,
    minHeight: 480,
    frame: false,
    resizable: true,
    backgroundColor: '#0a0a0a',
    title: 'Now Playing',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Simple drag-to-move since there's no title bar.
  win.webContents.on('did-finish-load', () => {
    win.webContents.insertCSS(`
      body { -webkit-app-region: drag; }
      button, input, .switch, .lyrics-panel { -webkit-app-region: no-drag; }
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
