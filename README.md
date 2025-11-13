# 📁 Desktop File Organizer AI

An intelligent file organization app powered by local AI that automatically categorizes and organizes your files with a beautiful, minimal interface.

![Windows](https://img.shields.io/badge/Windows-0078D6?style=flat&logo=windows&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-47848F?style=flat&logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)

## ✨ Features

- 🎨 **Minimal Design** - Beautiful 360x360px floating window with gradient background
- 🤖 **Local AI Powered** - Uses LM Studio for completely local file content analysis
- � **Drag & Drop** - Simply drag files onto the app to automatically organize them
- ⚡ **Smart Categorization** - AI analyzes file content to determine the best category
- 📌 **Always on Top** - Optional window pinning for easy access
- 💾 **Persistent Settings** - Your folder preferences are automatically saved
- 🎭 **Custom Titlebar** - Frameless window with full customization

## 🖼️ Screenshots

**Main Animation Screen**
- Floating folder icon with animated files
- Sparkle effects
- Drag & drop zone

**Context Menu** (Click anywhere on the window)
- ⚙️ Settings
- 📌 Pin/Unpin window
- ➖ Minimize
- ✖️ Exit

**Settings Modal**
- AI endpoint configuration
- Category folder selection
- Auto-save settings

## 🚀 Quick Start

### Prerequisites

1. **Node.js** (v18 or later)
2. **LM Studio** - [Download here](https://lmstudio.ai/)
   - Download a model (Recommended: Llama 3.2, Mistral)
   - Start the local server (default: `http://localhost:1234/v1`)

### Installation

```powershell
# Clone the repository
git clone <repository-url>
cd dl

# Install dependencies
npm install

# Run in development mode
npm run dev
```

### Build for Production

```powershell
# Build the app
npm run build

# Package as installer
npm run package
```

## 📖 How to Use

### First Time Setup

1. **Launch the app** - A 360x360px window will appear
2. **Click anywhere** on the window to open the menu
3. **Click "Settings" (⚙️)**
4. **Configure AI Settings:**
   - LM Studio Endpoint: `http://localhost:1234/v1`
   - Model Name: `local-model` (or your model name)
5. **Set Category Folders:** Click the 📂 button for each category
   - 문서 (Documents)
   - 이미지 (Images)
   - 비디오 (Videos)
   - 음악 (Music)
   - 압축파일 (Archives)
   - 기타 (Others)
6. **Click "Save"**

### Organizing Files

1. **Drag any file** onto the app window
2. **AI analyzes** the file content
3. **File is automatically moved** to the appropriate category folder
4. **Notification appears** showing the result: ✅ filename → category

## 🧠 AI-Powered Categorization

### Fast Extension-Based Classification
- **Images**: .jpg, .png, .gif, .svg, .webp
- **Videos**: .mp4, .avi, .mkv, .mov
- **Music**: .mp3, .wav, .flac, .aac
- **Archives**: .zip, .rar, .7z, .tar, .gz

### AI Content Analysis
- **Text files** (.txt, .md, .doc, .docx, .pdf) are analyzed by AI
- The local LLM reads file content and determines the most appropriate category
- Completely private - all processing happens locally

## 🛠️ Technology Stack

- **Electron** - Cross-platform desktop app framework
- **React** - UI library with TypeScript
- **Vite** - Fast development build tool
- **LM Studio** - Local LLM server (OpenAI-compatible API)
- **Chokidar** - File system monitoring (for future features)
- **OpenAI SDK** - API client for LM Studio

## 📂 Project Structure

```
dl/
├── src/
│   ├── main/                  # Electron main process
│   │   ├── index.ts           # App entry point
│   │   └── services/
│   │       ├── aiService.ts   # AI file analysis
│   │       └── fileMonitor.ts # File system monitoring
│   ├── renderer/              # React renderer process
│   │   ├── App.tsx            # Main app component
│   │   ├── components/
│   │   │   ├── AnimationScreen.tsx  # Animated main screen
│   │   │   ├── ContextMenu.tsx      # Right-click menu
│   │   │   ├── DropZone.tsx         # Drag & drop handler
│   │   │   └── SettingsModal.tsx    # Settings dialog
│   │   ├── index.css          # Styles
│   │   └── global.d.ts        # TypeScript definitions
│   └── preload.ts             # Electron IPC bridge
├── package.json
├── tsconfig.json
├── tsconfig.main.json
└── vite.config.ts
```

## 🎨 UI Features

### Main Window (360x360px)
- **Frameless** - Custom window controls
- **Transparent** - Smooth rounded corners
- **Always on Top** - Optional pinning
- **Draggable** - Move anywhere on screen

### Animations
- 🗂️ Floating folder icon
- 📄 Animated file icons
- ✨ Sparkle effects
- 🔄 Processing spinner

### Notifications
- ✅ Success: "filename → category"
- ❌ Error messages
- ⚠️ Configuration warnings

## ⚙️ Configuration

Settings are automatically saved to:
```
%APPDATA%/desktop-file-organizer-ai/settings.json
```

### Settings Schema
```json
{
  "folderConfig": {
    "문서": "C:/Users/YourName/Documents/...",
    "이미지": "C:/Users/YourName/Pictures/...",
    "비디오": "C:/Users/YourName/Videos/...",
    "음악": "C:/Users/YourName/Music/...",
    "압축파일": "C:/Users/YourName/Archives/...",
    "기타": "C:/Users/YourName/Others/..."
  },
  "aiConfig": {
    "endpoint": "http://localhost:1234/v1",
    "model": "local-model"
  }
}
```

## 🔧 Development

### Available Scripts

```powershell
# Development mode (with hot reload)
npm run dev

# Build renderer only
npm run build:renderer

# Build main process only
npm run build:electron

# Full build
npm run build

# Package for distribution
npm run package

# Start production build
npm start
```

### Key Development Notes

- **TypeScript errors** will be resolved after running `npm install`
- **Dev mode** uses Vite dev server on port 5173
- **Hot reload** works for renderer process only
- **Main process changes** require app restart

## 🐛 Troubleshooting

### App won't start
- Make sure all dependencies are installed: `npm install`
- Check if port 5173 is available
- Try deleting `node_modules` and reinstalling

### Files not organizing
- Verify LM Studio is running
- Check AI endpoint in settings
- Ensure all category folders are configured
- Look for error notifications in the app

### Cache errors (Windows)
- These are harmless Electron warnings
- Can be safely ignored
- Don't affect app functionality

## 📝 License

MIT

## 🙏 Acknowledgments

- [LM Studio](https://lmstudio.ai/) - For making local AI accessible
- [Electron](https://www.electronjs.org/) - For the awesome framework
- [React](https://react.dev/) - For the UI library

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

**Made with ❤️ using Local AI**
