import React from 'react';

interface ContentAreaProps {
  processedFiles: any[];
}

const ContentArea: React.FC<ContentAreaProps> = ({ processedFiles }) => {
  return (
    <div className="content-area">
      <div className="section">
        <div className="section-title">처리된 파일</div>
        {processedFiles.length === 0 ? (
          <p style={{ color: '#999', fontSize: '14px' }}>
            아직 처리된 파일이 없습니다. 모니터링을 시작하면 여기에 표시됩니다.
          </p>
        ) : (
          <div className="file-list">
            {processedFiles.map((file, index) => (
              <div key={index} className="file-item">
                <div>
                  <div className="file-name">{file.name}</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {file.originalPath}
                  </div>
                </div>
                <div className="file-category">{file.category}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="section" style={{ marginTop: '40px' }}>
        <div className="section-title">사용 방법</div>
        <div style={{ fontSize: '14px', lineHeight: '1.8', color: '#555' }}>
          <ol style={{ paddingLeft: '20px' }}>
            <li>LM Studio를 실행하고 로컬 서버를 시작하세요.</li>
            <li>왼쪽 사이드바에서 AI 설정에 LM Studio 엔드포인트를 입력하세요.</li>
            <li>모니터링할 폴더를 선택하세요.</li>
            <li>각 카테고리별로 파일을 이동할 대상 폴더를 선택하세요.</li>
            <li>"모니터링 시작" 버튼을 클릭하세요.</li>
            <li>선택한 폴더에 새 파일이 추가되면 AI가 자동으로 분석하여 적절한 폴더로 이동합니다.</li>
          </ol>
          <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '6px' }}>
            <strong>💡 팁:</strong>
            <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
              <li>LM Studio에서 추천 모델: Llama 3.2 또는 Mistral</li>
              <li>텍스트 파일(.txt, .md, .doc)은 내용을 분석하여 분류합니다.</li>
              <li>이미지, 비디오, 음악 파일은 확장자로 자동 분류됩니다.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentArea;
