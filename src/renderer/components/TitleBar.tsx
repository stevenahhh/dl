import React from 'react';

const TitleBar: React.FC = () => {
  const handleMinimize = () => {
    window.electronAPI?.minimizeWindow();
  };

  const handleMaximize = () => {
    window.electronAPI?.maximizeWindow();
  };

  const handleClose = () => {
    window.electronAPI?.closeWindow();
  };

  return (
    <div className="titlebar">
      <div className="titlebar-title">Desktop File Organizer AI</div>
      <div className="titlebar-controls">
        <button className="titlebar-button minimize" onClick={handleMinimize} />
        <button className="titlebar-button maximize" onClick={handleMaximize} />
        <button className="titlebar-button close" onClick={handleClose} />
      </div>
    </div>
  );
};

export default TitleBar;
