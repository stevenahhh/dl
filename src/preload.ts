import { contextBridge, ipcRenderer } from 'electron';

// Electron API를 안전하게 노출
contextBridge.exposeInMainWorld('electronAPI', {
  // 윈도우 제어
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  toggleAlwaysOnTop: () => ipcRenderer.invoke('window:toggleAlwaysOnTop'),
  closeWindow: () => ipcRenderer.invoke('window:close'),

  // 파일 다이얼로그
  selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),

  // 설정 저장/불러오기
  saveSettings: (settings: any) => ipcRenderer.invoke('settings:save', settings),
  loadSettings: () => ipcRenderer.invoke('settings:load'),

  // 파일 정리
  organizeDroppedFile: (filePath: string, targetFolders: Record<string, string>) =>
    ipcRenderer.invoke('file:organizeDroppedFile', filePath, targetFolders),

  // AI 설정
  configureAI: (config: any) => ipcRenderer.invoke('ai:configure', config)
});