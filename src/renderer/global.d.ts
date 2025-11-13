declare global {
  interface Window {
    electronAPI: {
      minimizeWindow: () => Promise<void>;
      toggleAlwaysOnTop: () => Promise<boolean>;
      closeWindow: () => Promise<void>;
      selectFolder: () => Promise<string>;
      saveSettings: (settings: any) => Promise<{ success: boolean }>;
      loadSettings: () => Promise<any>;
      organizeDroppedFile: (filePath: string, targetFolders: Record<string, string>) => Promise<any>;
      configureAI: (config: any) => Promise<{ success: boolean }>;
    };
  }
}

export { };
