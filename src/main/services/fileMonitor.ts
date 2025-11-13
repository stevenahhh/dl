import * as chokidar from 'chokidar';
import * as fs from 'fs';
import * as path from 'path';
import { AIService } from './aiService';
import { BrowserWindow } from 'electron';

export class FileMonitor {
  private watcher: chokidar.FSWatcher | null = null;
  private watchPath: string;
  private targetFolders: Record<string, string>;
  private aiService: AIService;
  private isRunning: boolean = false;

  constructor(watchPath: string, targetFolders: Record<string, string>, aiService: AIService) {
    this.watchPath = watchPath;
    this.targetFolders = targetFolders;
    this.aiService = aiService;
  }

  async start() {
    if (this.isRunning) {
      console.log('File monitor is already running');
      return;
    }

    this.watcher = chokidar.watch(this.watchPath, {
      ignored: /(^|[\/\\])\../, // 숨김 파일 무시
      persistent: true,
      ignoreInitial: true, // 초기 파일은 무시
      depth: 0 // 하위 디렉토리는 감시하지 않음
    });

    this.watcher
      .on('add', async (filePath) => {
        await this.handleNewFile(filePath);
      })
      .on('error', (error) => {
        console.error('Watcher error:', error);
        this.sendToRenderer('file:error', { message: error.message });
      });

    this.isRunning = true;
    console.log(`File monitor started for: ${this.watchPath}`);
  }

  stop() {
    if (this.watcher) {
      this.watcher.close();
      this.watcher = null;
    }
    this.isRunning = false;
    console.log('File monitor stopped');
  }

  private async handleNewFile(filePath: string) {
    try {
      console.log(`New file detected: ${filePath}`);

      // 파일이 완전히 작성될 때까지 대기
      await this.waitForFileReady(filePath);

      // AI로 파일 분석
      const category = await this.aiService.analyzeFile(filePath);
      console.log(`File categorized as: ${category}`);

      // 대상 폴더로 이동
      const targetFolder = this.targetFolders[category];
      if (!targetFolder) {
        console.error(`No target folder configured for category: ${category}`);
        return;
      }

      const fileName = path.basename(filePath);
      const targetPath = path.join(targetFolder, fileName);

      // 동일한 파일명이 있으면 번호 추가
      const finalPath = this.getUniqueFilePath(targetPath);

      // 파일 이동
      fs.renameSync(filePath, finalPath);
      console.log(`File moved from ${filePath} to ${finalPath}`);

      // 렌더러에 알림
      this.sendToRenderer('file:processed', {
        name: fileName,
        originalPath: filePath,
        targetPath: finalPath,
        category
      });

    } catch (error: any) {
      console.error('Error handling file:', error);
      this.sendToRenderer('file:error', {
        message: error.message,
        filePath
      });
    }
  }

  private async waitForFileReady(filePath: string, maxWait: number = 5000): Promise<void> {
    const startTime = Date.now();
    let lastSize = 0;

    while (Date.now() - startTime < maxWait) {
      try {
        const stats = fs.statSync(filePath);
        const currentSize = stats.size;

        if (currentSize === lastSize && currentSize > 0) {
          // 파일 크기가 변하지 않으면 준비된 것으로 간주
          await this.sleep(500); // 추가 대기
          return;
        }

        lastSize = currentSize;
        await this.sleep(200);
      } catch (error) {
        // 파일이 아직 접근 불가능할 수 있음
        await this.sleep(200);
      }
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getUniqueFilePath(filePath: string): string {
    if (!fs.existsSync(filePath)) {
      return filePath;
    }

    const dir = path.dirname(filePath);
    const ext = path.extname(filePath);
    const nameWithoutExt = path.basename(filePath, ext);

    let counter = 1;
    let newPath = filePath;

    while (fs.existsSync(newPath)) {
      newPath = path.join(dir, `${nameWithoutExt} (${counter})${ext}`);
      counter++;
    }

    return newPath;
  }

  private sendToRenderer(channel: string, data: any) {
    const windows = BrowserWindow.getAllWindows();
    if (windows.length > 0) {
      windows[0].webContents.send(channel, data);
    }
  }
}
