import React from 'react';

const AnimationScreen: React.FC = () => {
  return (
    <div className="animation-screen">
      <div className="file-organizer-animation">
        {/* 폴더 아이콘 */}
        <div className="folder-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"
              fill="url(#folderGradient)"
            />
            <defs>
              <linearGradient id="folderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 파일 아이콘들 (애니메이션) */}
        <div className="files-animation">
          <div className="file-icon file-1"></div>
          <div className="file-icon file-2"></div>
          <div className="file-icon file-3"></div>
        </div>

        {/* 반짝이는 별 효과 */}
        <div className="sparkles">
          <div className="sparkle sparkle-1">✨</div>
          <div className="sparkle sparkle-2">✨</div>
          <div className="sparkle sparkle-3">✨</div>
        </div>
      </div>

      <div className="app-title">File Organizer AI</div>
      <div className="app-subtitle">파일을 드래그하여 자동 정리</div>
    </div>
  );
};

export default AnimationScreen;
