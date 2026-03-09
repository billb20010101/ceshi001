const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');

const CLAUDE_URL = 'https://claude.ai';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 980,
    minHeight: 720,
    autoHideMenuBar: true,
    title: 'Claude UOS',
    backgroundColor: '#111827',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.loadURL(CLAUDE_URL);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    const sameOrigin = url.startsWith(CLAUDE_URL) || url.startsWith('https://www.claude.ai');
    if (!sameOrigin) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.control && input.key.toLowerCase() === 'r') {
      event.preventDefault();
    }
    if (input.key === 'F12') {
      event.preventDefault();
    }
  });

  return mainWindow;
}

function buildMenu(window) {
  const template = [
    {
      label: '操作',
      submenu: [
        { label: '刷新', accelerator: 'CmdOrCtrl+Shift+R', click: () => window.webContents.reloadIgnoringCache() },
        { label: '返回', accelerator: 'Alt+Left', click: () => window.webContents.navigationHistory.goBack() },
        { label: '前进', accelerator: 'Alt+Right', click: () => window.webContents.navigationHistory.goForward() },
        { type: 'separator' },
        { role: 'quit', label: '退出' }
      ]
    },
    {
      label: '帮助',
      submenu: [
        { label: '打开 Claude 官网', click: () => shell.openExternal('https://claude.ai') }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(async () => {
  await session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });

  const mainWindow = createWindow();
  buildMenu(mainWindow);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      const win = createWindow();
      buildMenu(win);
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
