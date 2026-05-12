import { app, BrowserWindow, protocol, net, shell } from 'electron'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.join(__dirname, '..', 'dist')

// Intercept file:// requests so absolute paths like /videos/foo.mp4
// resolve to <app>/dist/videos/foo.mp4 instead of the filesystem root.
protocol.handle('file', (request) => {
  const url = new URL(request.url)
  let filePath = decodeURIComponent(url.pathname)

  // On Windows, pathname starts with /C:/... — strip the leading slash
  if (process.platform === 'win32' && filePath.startsWith('/')) {
    const drive = filePath.match(/^\/[A-Za-z]:/)
    if (drive) {
      // Already an absolute Windows path — serve as-is
      return net.fetch(pathToFileURL(filePath.slice(1)).href)
    }
  }

  // Bare absolute paths like /videos/foo.mp4 or /assets/index.js
  // → remap to dist/ folder
  if (filePath.startsWith('/videos/') || filePath.startsWith('/assets/') || filePath === '/favicon.svg') {
    filePath = path.join(distPath, filePath)
    return net.fetch(pathToFileURL(filePath).href)
  }

  // Everything else (real absolute paths) — pass through unchanged
  return net.fetch(request.url)
})

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'TatvaCare Demo',
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  win.loadFile(path.join(distPath, 'index.html'))

  // Open external links (like the ZyVelor Insights demo) in system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url)
      return { action: 'deny' }
    }
    return { action: 'allow' }
  })

  // Hide menu bar for a clean presentation look
  win.setMenuBarVisibility(false)
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  app.quit()
})
