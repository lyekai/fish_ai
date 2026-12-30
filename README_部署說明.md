# 畢氏定理釣魚｜Vercel + Gemini AI 助手

## 專案內容

- `index.html`：以 v23 為基礎，啟用 AI 學習助手、持續對話與串流打字效果。
- `api/generate.js`：Vercel Serverless Function，於伺服器端呼叫 Gemini API。
- `package.json`：安裝 Google 官方 `@google/genai` SDK。

## Vercel 部署

1. 將本資料夾中的檔案放在 GitHub Repository 根目錄。
2. 將 Repository 匯入 Vercel，Framework Preset 選 `Other`，Build Command 留空，Output Directory 設為 `.`（若 Vercel 專案設定不需要指定，保留預設即可）。
3. 在 Vercel 專案的 Settings → Environment Variables 新增：
   - `GEMINI_API_KEY`：Google AI Studio 取得的 API Key。
   - `GEMINI_MODEL`：AI Studio 中目前可用的模型 ID。程式預設為 `gemini-3.5-flash-lite`；若你的專案看不到或無法使用此模型，請改成 AI Studio 顯示且可呼叫的模型 ID。
4. 儲存環境變數後，重新 Deploy。
5. 部署完成後開啟網站，進入教學區，點右下角「AI 學習助手」測試。

## 本機測試

需先安裝 Node.js 與 Vercel CLI：

```bash
npm install
npm install -g vercel
vercel dev
```

在本機測試時，可建立 `.env.local`（不要提交到 GitHub）：

```env
GEMINI_API_KEY=你的_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite
```

## 安全提醒

- 絕對不要把 Gemini API Key 寫進 `index.html`、任何前端 JavaScript 或公開 GitHub Repository。
- `.env.local` 不可提交；建議在 `.gitignore` 加入 `.env.local`、`.env*`（但保留 `.env.example`）。
- 目前 API 有輸入長度、歷史訊息數量與輸出 Token 限制，但尚未加入可跨 Vercel 執行個體的每位學生每日配額。若要正式公開給學生使用，下一階段應加入 Firebase Authentication / Firestore 或 Upstash 等持久化限流。
- CORS 不等於身分驗證。這份前端使用相對路徑 `/api/generate`，由同一個 Vercel 網站呼叫 API。
- 不要讓學生輸入姓名、電話、學號或其他個人資料。

## AI 行為

- 第 1～7 段：依目前單元限制主題，協助觀念理解與追問。
- 第 8～10 段：分別採初級、中級、高級挑戰；要求出題時一次一題，先提示，不直接公布完整答案。
- 回覆使用 Gemini 串流，前端收到文字後以逐字效果呈現。
