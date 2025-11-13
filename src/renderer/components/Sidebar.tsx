import React from 'react';
import { FolderConfig, AIConfig } from '../App';

interface SidebarProps {
  isMonitoring: boolean;
  watchPath: string;
  setWatchPath: (path: string) => void;
  folderConfig: FolderConfig;
  setFolderConfig: (config: FolderConfig) => void;
  aiConfig: AIConfig;
  setAIConfig: (config: AIConfig) => void;
  onStartMonitoring: () => void;
  onStopMonitoring: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isMonitoring,
  watchPath,
  setWatchPath,
  folderConfig,
  setFolderConfig,
  aiConfig,
  setAIConfig,
  onStartMonitoring,
  onStopMonitoring
}) => {
  const selectWatchFolder = async () => {
    const path = await window.electronAPI?.selectFolder();
    if (path) setWatchPath(path);
  };

  const selectCategoryFolder = async (category: string) => {
    const path = await window.electronAPI?.selectFolder();
    if (path) {
      setFolderConfig({ ...folderConfig, [category]: path });
    }
  };

  return (
    <div className="sidebar">
      <div className="section">
        <div className="section-title">
          <span className={`status-indicator ${isMonitoring ? 'active' : 'inactive'}`} />
          모니터링 상태
        </div>
        {isMonitoring ? (
          <button className="button" onClick={onStopMonitoring}>
            모니터링 중지
          </button>
        ) : (
          <button className="button" onClick={onStartMonitoring}>
            모니터링 시작
          </button>
        )}
      </div>

      <div className="section">
        <div className="section-title">감시 폴더</div>
        <button className="button" onClick={selectWatchFolder} disabled={isMonitoring}>
          폴더 선택
        </button>
        {watchPath && (
          <div className="folder-item" style={{ marginTop: '10px' }}>
            <div className="folder-path">{watchPath}</div>
          </div>
        )}
      </div>

      <div className="section">
        <div className="section-title">AI 설정</div>
        <div className="folder-label">LM Studio 엔드포인트</div>
        <input
          className="input"
          type="text"
          value={aiConfig.endpoint}
          onChange={(e) => setAIConfig({ ...aiConfig, endpoint: e.target.value })}
          disabled={isMonitoring}
          placeholder="http://localhost:1234/v1"
        />
        <div className="folder-label">모델 이름</div>
        <input
          className="input"
          type="text"
          value={aiConfig.model}
          onChange={(e) => setAIConfig({ ...aiConfig, model: e.target.value })}
          disabled={isMonitoring}
          placeholder="local-model"
        />
      </div>

      <div className="section">
        <div className="section-title">카테고리 폴더</div>
        {Object.keys(folderConfig).map((category) => (
          <div key={category} style={{ marginBottom: '15px' }}>
            <div className="folder-label">{category}</div>
            <button
              className="button"
              onClick={() => selectCategoryFolder(category)}
              disabled={isMonitoring}
              style={{ fontSize: '12px', padding: '6px 12px', width: '100%' }}
            >
              {folderConfig[category] ? '변경' : '선택'}
            </button>
            {folderConfig[category] && (
              <div className="folder-item" style={{ marginTop: '5px' }}>
                <div className="folder-path" style={{ fontSize: '11px' }}>
                  {folderConfig[category]}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
