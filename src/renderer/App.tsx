import React, { useState, useEffect } from 'react';
import AnimationScreen from './components/AnimationScreen';
import ContextMenu from './components/ContextMenu';
import SettingsModal from './components/SettingsModal';
import DropZone from './components/DropZone';

export interface FolderConfig {
  [category: string]: string;
}

export interface AIConfig {
  endpoint: string;
  model: string;
}

export interface Settings {
  folderConfig: FolderConfig;
  aiConfig: AIConfig;
}

const App: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(true);
  const [settings, setSettings] = useState<Settings>({
    folderConfig: {
      '문서': '',
      '이미지': '',
      '비디오': '',
      '음악': '',
      '압축파일': '',
      '기타': ''
    },
    aiConfig: {
      endpoint: 'http://localhost:1234/v1',
      model: 'local-model'
    }
  });
  const [notification, setNotification] = useState<string>('');

  useEffect(() => {
    // 저장된 설정 불러오기
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const loaded = await window.electronAPI.loadSettings();
    if (loaded) {
      setSettings(loaded);
      await window.electronAPI.configureAI(loaded.aiConfig);
    }
  };

  const saveSettings = async (newSettings: Settings) => {
    setSettings(newSettings);
    await window.electronAPI.saveSettings(newSettings);
    await window.electronAPI.configureAI(newSettings.aiConfig);
  };

  const handleClick = () => {
    if (!showSettings) {
      setShowMenu(!showMenu);
    }
  };

  const handleToggleAlwaysOnTop = async () => {
    const newState = await window.electronAPI.toggleAlwaysOnTop();
    setIsAlwaysOnTop(newState);
    setShowMenu(false);
  };

  const handleMinimize = () => {
    window.electronAPI.minimizeWindow();
    setShowMenu(false);
  };

  const handleClose = () => {
    window.electronAPI.closeWindow();
  };

  const handleOpenSettings = () => {
    setShowMenu(false);
    setShowSettings(true);
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="app-container" onClick={handleClick}>
      <AnimationScreen />
      <DropZone
        settings={settings}
        onFileOrganized={showNotification}
      />
      {showMenu && (
        <ContextMenu
          onSettings={handleOpenSettings}
          onToggleAlwaysOnTop={handleToggleAlwaysOnTop}
          onMinimize={handleMinimize}
          onClose={handleClose}
          isAlwaysOnTop={isAlwaysOnTop}
        />
      )}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={saveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
    </div>
  );
};

export default App;
