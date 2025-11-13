import React, { useState } from 'react';
import { Settings } from '../App';

interface SettingsModalProps {
  settings: Settings;
  onSave: (settings: Settings) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSave, onClose }) => {
  const [localSettings, setLocalSettings] = useState<Settings>(settings);

  const handleSelectFolder = async (category: string) => {
    const path = await window.electronAPI.selectFolder();
    if (path) {
      setLocalSettings({
        ...localSettings,
        folderConfig: {
          ...localSettings.folderConfig,
          [category]: path
        }
      });
    }
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>설정</h2>
          <button className="close-button" onClick={onClose}>✖️</button>
        </div>

        <div className="modal-body">
          {/* AI 설정 */}
          <div className="settings-section">
            <h3>🤖 AI 설정</h3>
            <div className="input-group">
              <label>LM Studio 엔드포인트</label>
              <input
                type="text"
                value={localSettings.aiConfig.endpoint}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  aiConfig: { ...localSettings.aiConfig, endpoint: e.target.value }
                })}
                placeholder="http://localhost:1234/v1"
              />
            </div>
            <div className="input-group">
              <label>모델 이름</label>
              <input
                type="text"
                value={localSettings.aiConfig.model}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  aiConfig: { ...localSettings.aiConfig, model: e.target.value }
                })}
                placeholder="local-model"
              />
            </div>
          </div>

          {/* 폴더 설정 */}
          <div className="settings-section">
            <h3>📁 카테고리별 폴더</h3>
            {Object.keys(localSettings.folderConfig).map((category) => (
              <div key={category} className="folder-setting">
                <div className="folder-category">{category}</div>
                <div className="folder-path-container">
                  <input
                    type="text"
                    className="folder-path-input"
                    value={localSettings.folderConfig[category]}
                    readOnly
                    placeholder="폴더를 선택하세요"
                  />
                  <button
                    className="select-folder-button"
                    onClick={() => handleSelectFolder(category)}
                  >
                    📂
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="button button-secondary" onClick={onClose}>
            취소
          </button>
          <button className="button button-primary" onClick={handleSave}>
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
