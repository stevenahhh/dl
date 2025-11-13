import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import { FileMonitor } from './services/fileMonitor';
import { AIService } from './services/aiService';

let mainWindow: BrowserWindow | null = null;
let fileMonitor: FileMonitor | null = null;
let aiService: AIService | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 360,
    height: 360,
    resizable: false, // 크기 조절 불가
    frame: false, // 기본 제목표시줄 제거
    transparent: true, // 투명 윈도우
    backgroundColor: '#00000000',
    alwaysOnTop: true, // 항상 위에 표시
    skipTaskbar: false, // 작업 표시줄에는 표시
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, '../preload.js')
    }
  });

  // 개발 환경에서는 Vite 서버로, 프로덕션에서는 빌드된 파일로 연결
  const isDev = !app.isPackaged;

  if (isDev) {
    // Vite 개발 서버 URL (포트가 변경될 수 있음)
    const loadDevServer = async () => {
      const ports = [5173, 5174, 5175];
      for (const port of ports) {
        try {
          await mainWindow!.loadURL(`http://localhost:${port}`);
          console.log(`Successfully connected to Vite dev server on port ${port}`);
          break;
        } catch (err) {
          console.log(`Failed to connect to port ${port}, trying next...`);
        }
      }
    };
    loadDevServer();
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  // AI 서비스 초기화
  aiService = new AIService();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC 핸들러들
ipcMain.handle('window:minimize', () => {
  mainWindow?.minimize();
});

ipcMain.handle('window:toggleAlwaysOnTop', () => {
  const isOnTop = mainWindow?.isAlwaysOnTop();
  mainWindow?.setAlwaysOnTop(!isOnTop);
  return !isOnTop;
});

ipcMain.handle('window:close', () => {
  mainWindow?.close();
});

ipcMain.handle('dialog:selectFolder', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });
  return result.filePaths[0];
});

ipcMain.handle('settings:save', async (_, settings: any) => {
  const { app } = require('electron');
  const fs = require('fs');
  const settingsPath = path.join(app.getPath('userData'), 'settings.json');
  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
  return { success: true };
});

ipcMain.handle('settings:load', async () => {
  const { app } = require('electron');
  const fs = require('fs');
  const settingsPath = path.join(app.getPath('userData'), 'settings.json');

  if (fs.existsSync(settingsPath)) {
    const data = fs.readFileSync(settingsPath, 'utf-8');
    return JSON.parse(data);
  }
  return null;
});

ipcMain.handle('file:organizeDroppedFile', async (_, filePath: string, targetFolders: Record<string, string>) => {
  if (!aiService) {
    return { error: 'AI service not initialized' };
  }

  try {
    const category = await aiService.analyzeFile(filePath);
    const targetFolder = targetFolders[category];

    if (!targetFolder) {
      return { error: `No target folder configured for category: ${category}` };
    }

    const fs = require('fs');
    const fileName = path.basename(filePath);
    let targetPath = path.join(targetFolder, fileName);

    // 중복 파일명 처리
    let counter = 1;
    while (fs.existsSync(targetPath)) {
      const ext = path.extname(fileName);
      const nameWithoutExt = path.basename(fileName, ext);
      targetPath = path.join(targetFolder, `${nameWithoutExt} (${counter})${ext}`);
      counter++;
    }

    fs.renameSync(filePath, targetPath);

    return {
      success: true,
      category,
      targetPath,
      fileName
    };
  } catch (error: any) {
    return { error: error.message };
  }
});

ipcMain.handle('ai:analyzeFile', async (_, filePath: string) => {
  if (!aiService) {
    return { error: 'AI service not initialized' };
  }

  const category = await aiService.analyzeFile(filePath);
  return { category };
});

ipcMain.handle('ai:configure', async (_, config: any) => {
  if (!aiService) {
    return { error: 'AI service not initialized' };
  }

  await aiService.configure(config);
  return { success: true };
});
