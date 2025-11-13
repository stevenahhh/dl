import React from 'react';

interface ContextMenuProps {
  onSettings: () => void;
  onToggleAlwaysOnTop: () => void;
  onMinimize: () => void;
  onClose: () => void;
  isAlwaysOnTop: boolean;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  onSettings,
  onToggleAlwaysOnTop,
  onMinimize,
  onClose,
  isAlwaysOnTop
}) => {
  return (
    <div className="context-menu" onClick={(e) => e.stopPropagation()}>
      <div className="menu-item" onClick={onSettings}>
        <span className="menu-icon">⚙️</span>
        <span>설정</span>
      </div>
      <div className="menu-item" onClick={onToggleAlwaysOnTop}>
        <span className="menu-icon">{isAlwaysOnTop ? '📌' : '📍'}</span>
        <span>{isAlwaysOnTop ? '창 고정 해제' : '창 고정'}</span>
      </div>
      <div className="menu-separator"></div>
      <div className="menu-item" onClick={onMinimize}>
        <span className="menu-icon">➖</span>
        <span>최소화</span>
      </div>
      <div className="menu-item menu-item-danger" onClick={onClose}>
        <span className="menu-icon">✖️</span>
        <span>나가기</span>
      </div>
    </div>
  );
};

export default ContextMenu;
