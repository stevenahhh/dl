import React, { useState } from 'react';
import { Settings } from '../App';

interface DropZoneProps {
  settings: Settings;
  onFileOrganized: (message: string) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ settings, onFileOrganized }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;

    // 설정 확인
    const hasEmptyFolders = Object.values(settings.folderConfig).some(path => !path);
    if (hasEmptyFolders) {
      onFileOrganized('⚠️ 설정에서 폴더를 먼저 지정해주세요');
      return;
    }

    setIsProcessing(true);

    for (const file of files) {
      try {
        // Electron에서 file.path를 사용할 수 있습니다
        const filePath = (file as any).path;
        if (!filePath) {
          onFileOrganized(`❌ ${file.name}: 파일 경로를 찾을 수 없습니다`);
          continue;
        }

        const result = await window.electronAPI.organizeDroppedFile(
          filePath,
          settings.folderConfig
        );

        if (result.success) {
          onFileOrganized(`✅ ${result.fileName} → ${result.category}`);
        } else {
          onFileOrganized(`❌ ${file.name}: ${result.error}`);
        }
      } catch (error: any) {
        onFileOrganized(`❌ ${file.name}: ${error.message}`);
      }
    }

    setIsProcessing(false);
  };

  return (
    <div
      className={`drop-zone ${isDragging ? 'dragging' : ''} ${isProcessing ? 'processing' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={(e) => e.stopPropagation()}
    >
      {isDragging && (
        <div className="drop-overlay">
          <div className="drop-message">
            📁 파일을 여기에 놓으세요
          </div>
        </div>
      )}
      {isProcessing && (
        <div className="processing-overlay">
          <div className="spinner"></div>
          <div className="processing-message">처리 중...</div>
        </div>
      )}
    </div>
  );
};

export default DropZone;
