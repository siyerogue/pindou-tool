const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const APP_TITLE = '拼豆图纸工具';

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 1100,
    minHeight: 720,
    show: false,
    backgroundColor: '#ffffff',
    title: APP_TITLE,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => win.show());

  // 弹出窗口（施工图打印页）走内置窗口，外部链接走系统浏览器
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url || url === 'about:blank' || url.startsWith('file:') || url.startsWith('blob:') || url.startsWith('data:')) {
      return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true, width: 1000, height: 800 } };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.setName(APP_TITLE);
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
