# SoundSphere

> 一個現代化的音樂平台前端應用

[![React](https://img.shields.io/badge/React-19.1.1-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.18-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7.1.14-646cff?logo=vite)](https://vitejs.dev/)

## 專案簡介

SoundSphere 是一個基於 React 和 TypeScript 構建的現代化音樂平台前端應用。使用 Tailwind CSS 打造精美的用戶界面，提供流暢的用戶體驗。

## 已實現功能

### 用戶認證系統

### 設計特色
- Tailwind CSS

## 設計稿

查看完整設計稿：[Figma - SoundSphere](https://www.figma.com/design/P0uPiIk2Zv9tk9nTopLFV2/SoundSphere?node-id=4-23&p=f&t=2n95Ggx648KOKwxl-0)

## 技術棧

| 類別 | 技術 | 版本 | 用途 |
|------|------|------|----|
| 核心框架 | React | 19.1.1 | UI 構建 |
| 類型系統 | TypeScript | 5.9.3 | 類型安全 |
| 構建工具 | Vite (Rolldown) | 7.1.14 | 超快速開發 |
| 樣式框架 | Tailwind CSS | 3.4.18 | 工具優先 CSS |
| CSS 處理 | PostCSS | 8.5.6 | CSS 轉換 |
| 瀏覽器兼容 | Autoprefixer | 10.4.21 | 自動前綴 |
| 代碼規範 | ESLint | 9.36.0 | 檢查 |

## 快速開始

### 前置需求
- **Node.js** >= 18.0
- **npm** >= 9.0 或 **yarn** >= 1.22

### 安裝步驟

```bash
# 1. clone 專案（或下載 ZIP）
git clone https://github.com/你的用戶名/sp-frontend.git

# 2. 進入專案目錄
cd sp-frontend

# 3. 安裝依賴
npm install

# 4. 啟動開發伺服器
npm run dev
```

開發伺服器會在幾秒內啟動，訪問 **http://localhost:5173** 查看應用 🚀

## 開發指令

```bash
# 開發模式
npm run dev

# 生產構建
npm run build

# 預覽構建結果
npm run preview

# 代碼檢查
npm run lint
```

## 專案結構

```
sp-frontend/
├── public/                    # 靜態資源
│   └── vite.svg
├── src/
│   ├── assets/               # 圖片、字體等
│   │   └── react.svg
│   ├── components/           # React 組件
│   │   └── LoginPage.tsx    # 登入頁面組件
│   ├── App.tsx              # 主應用組件
│   ├── main.tsx             # 應用入口
│   └── index.css            # 全局樣式（含 Tailwind）
├── .gitignore               # Git 忽略配置
├── index.html               # HTML 模板
├── package.json             # 依賴管理
├── tailwind.config.js       # Tailwind 配置
├── postcss.config.js        # PostCSS 配置
├── tsconfig.json            # TypeScript 基礎配置
├── tsconfig.app.json        # 應用 TypeScript 配置
├── tsconfig.node.json       # Node TypeScript 配置
├── vite.config.ts           # Vite 配置
├── eslint.config.js         # ESLint 配置
└── README.md                # 專案文檔（你在看的就是！）
```

## 核心組件說明

### LoginPage 組件
位置：`src/components/LoginPage.tsx`

**功能：**
- mail和密碼輸入
- 實時表單驗證
- 錯誤提示顯示
- 密碼可見性切換
- 記住我選項
- 載入狀態動畫

**使用的 React Hooks：**
- `useState` - 管理表單狀態、錯誤訊息、載入狀態

**Tailwind 特色：**
- 響應式設計（`min-h-screen`, `max-w-md`）
- 漸變背景（`bg-gradient-to-br`）
- 條件樣式（動態 className）
- Hover 和 Focus 效果

## 開發環境設置

### WebStorm（推薦）
1. 打開專案
2. 右側 `npm` 面板 → 雙擊 `dev`
3. 或終端輸入：`npm run dev`

**快捷鍵：**
- 運行：`Control + R` (Mac) / `Shift + F10` (Windows)
- 停止：`Cmd + F2` (Mac) / `Ctrl + F2` (Windows)

### VS Code
1. 安裝推薦擴展：
   - ESLint
   - Tailwind CSS IntelliSense
   - TypeScript Vue Plugin (Volar)
2. 終端運行：`npm run dev`

## 部署

### Vercel（推薦 - 零配置）

#### 方式 1：CLI 部署
```bash
# 安裝 Vercel CLI
npm install -g vercel

# 登入
vercel login

# 部署到生產環境
vercel --prod
```

#### 方式 2：網站部署
1. 前往 [vercel.com](https://vercel.com)
2. 用 GitHub 登入
3. 導入你的 repository
4. 點擊 Deploy
5. 完成！獲得免費的 `.vercel.app` 域名

### 其他平台
- **Netlify** - 拖放 `dist` 資料夾即可
- **GitHub Pages** - 免費靜態網站託管
- **Cloudflare Pages** - 全球 CDN 加速

## 專案預覽

## 開發路線圖

### 計劃中的功能
- [ ] 註冊頁面
- [ ] 忘記密碼流程
- [ ] 首頁/儀表板
- [ ] 音樂播放器組件
- [ ] 用戶個人資料頁面
- [ ] React Router 多頁面導航
- [ ] 狀態管理（Zustand/Redux）
- [ ] 後端 API 整合
- [ ] JWT Token 管理
- [ ] 深色模式切換

## 常見問題

### 問題 1：開發伺服器無法啟動
```bash
# 解決方法：清除緩存並重新安裝
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### 問題 2：Tailwind 樣式不生效
- 檢查 `tailwind.config.js` 中的 `content` 路徑
- 確保 `index.css` 包含 `@tailwind` 指令
- 重啟開發伺服器

### 問題 3：TypeScript 報錯
```bash
# 檢查類型錯誤
npm run build
```

### 問題 4：端口被佔用
Vite 會自動切換到下一個可用端口（5174, 5175...）

##  學習資源

### 官方文檔
- [React 文檔](https://react.dev/) - React 19 新特性
- [TypeScript 手冊](https://www.typescriptlang.org/docs/) - 類型系統
- [Tailwind CSS](https://tailwindcss.com/docs) - 工具類參考
- [Vite 指南](https://vitejs.dev/guide/) - 構建工具

### 推薦教程
- [React 官方教學](https://react.dev/learn)
- [TypeScript 深入淺出](https://basarat.gitbook.io/typescript/)
- [Tailwind CSS 實戰](https://www.youtube.com/watch?v=UBOj6rqRUME)

## 貢獻指南

歡迎提交 Pull Request！

1. Fork 本專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

##  授權

本專案採用 MIT License - 詳見 [LICENSE](LICENSE) 文件




**Ricky Hsieh**

- GitHub: [@rickyhsieh](https://github.com/rickyhsieh)
- Email: rickyhsieh0302@gmail.com
---
