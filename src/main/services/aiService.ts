import OpenAI from 'openai';
import * as fs from 'fs';
import * as path from 'path';

export interface AIConfig {
  endpoint: string;
  model: string;
}

export class AIService {
  private client: OpenAI | null = null;
  private config: AIConfig = {
    endpoint: 'http://localhost:1234/v1',
    model: 'qwen/qwen3-4b-2507'
  };

  async configure(config: AIConfig) {
    this.config = config;
    this.client = new OpenAI({
      baseURL: config.endpoint,
      apiKey: 'not-needed' // LM Studio는 API 키가 필요없음
    });
  }

  async analyzeFile(filePath: string): Promise<string> {
    const ext = path.extname(filePath).toLowerCase();

    // 확장자 기반 빠른 분류
    const extensionCategories: Record<string, string> = {
      // 이미지
      '.jpg': '이미지',
      '.jpeg': '이미지',
      '.png': '이미지',
      '.gif': '이미지',
      '.bmp': '이미지',
      '.svg': '이미지',
      '.webp': '이미지',

      // 비디오
      '.mp4': '비디오',
      '.avi': '비디오',
      '.mkv': '비디오',
      '.mov': '비디오',
      '.wmv': '비디오',
      '.flv': '비디오',

      // 음악
      '.mp3': '음악',
      '.wav': '음악',
      '.flac': '음악',
      '.aac': '음악',
      '.ogg': '음악',
      '.m4a': '음악',

      // 압축파일
      '.zip': '압축파일',
      '.rar': '압축파일',
      '.7z': '압축파일',
      '.tar': '압축파일',
      '.gz': '압축파일',
      '.bz2': '압축파일'
    };

    if (extensionCategories[ext]) {
      return extensionCategories[ext];
    }

    // 텍스트 파일은 내용 분석
    const textExtensions = ['.txt', '.md', '.doc', '.docx', '.pdf', '.rtf'];
    if (textExtensions.includes(ext)) {
      try {
        const content = await this.readFileContent(filePath);
        return await this.analyzeTextContent(content);
      } catch (error) {
        console.error('Error analyzing text content:', error);
        return '문서';
      }
    }

    return '기타';
  }

  private async readFileContent(filePath: string): Promise<string> {
    // 파일 크기 제한 (5MB)
    const stats = fs.statSync(filePath);
    if (stats.size > 5 * 1024 * 1024) {
      // 큰 파일은 처음 일부만 읽기
      const buffer = Buffer.alloc(10000);
      const fd = fs.openSync(filePath, 'r');
      fs.readSync(fd, buffer, 0, 10000, 0);
      fs.closeSync(fd);
      return buffer.toString('utf-8');
    }

    return fs.readFileSync(filePath, 'utf-8');
  }

  private async analyzeTextContent(content: string): Promise<string> {
    if (!this.client) {
      return '문서';
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.config.model,
        messages: [
          {
            role: 'system',
            content: `당신은 파일 내용을 분석하여 적절한 카테고리를 분류하는 AI입니다.
다음 카테고리 중 하나만 선택해주세요: 문서, 이미지, 비디오, 음악, 압축파일, 기타
카테고리 이름만 답변하세요.`
          },
          {
            role: 'user',
            content: `다음 파일 내용을 분석하여 카테고리를 분류해주세요:\n\n${content.substring(0, 1000)}`
          }
        ],
        temperature: 0.3,
        max_tokens: 10
      });

      const category = response.choices[0]?.message?.content?.trim() || '문서';

      // 유효한 카테고리인지 확인
      const validCategories = ['문서', '이미지', '비디오', '음악', '압축파일', '기타'];
      return validCategories.includes(category) ? category : '문서';

    } catch (error) {
      console.error('Error calling AI service:', error);
      return '문서';
    }
  }
}
