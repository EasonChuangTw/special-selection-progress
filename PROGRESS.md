# 特殊選才資訊與交叉查榜平台 — 開發進度與功能規劃總表

> **連結來源對話框**：[建立特殊選才資訊與交叉查榜平台開發骨架](conversation://c2ea205b-ec8a-4e8c-930a-09d4cbd1408f)（ID: `c2ea205b-ec8a-4e8c-930a-09d4cbd1408f`）  
> **專案本機路徑**：`c:\Users\user\OneDrive\Desktop\特殊選材平台`  
> **主網站 4G／5G 手機預覽網址（GitHub Pages・免金鑰靜態版）**：https://easonchuangtw.github.io/special-selection-hub/  
> **主網站本機完整版（含 Supabase 連線）**：`http://127.0.0.1:8000`  
> **進度看板 4G／5G 永久網址（GitHub Pages）**：https://easonchuangtw.github.io/special-selection-progress/  
> **進度看板本機網址**：`http://127.0.0.1:8080`（支援同 Wi-Fi 手機區網掃 QR Code 觀看與即時存檔）  
> **最後同步時間**：`2026-12-27 00:23 (UTC+8)`（已完成全部 13 項發想優化清單，進入 Phase 7 最後 3 項）

---

## 一、總體進度概覽

| 指標 | 目前狀態 |
| :--- | :--- |
| **整體完成率** | **92%**（33 / 36 項主階段任務已完成） |
| **已完成階段** | Phase 1～Phase 6（6 / 7 階段完成）＋ Phase 7 已完成 1 / 4 |
| **剩餘主階段** | **Phase 7（剩 3 項）**：匯入真實歷年簡章、匯入正式交叉查榜資料、正式架站部署（Vercel／自訂網域＋Google Search Console＋SMTP／OAuth） |
| **互動待辦清單** | [backlog.json](file:///c:/Users/user/OneDrive/Desktop/%E7%89%B9%E6%AE%8A%E9%81%B8%E6%9D%90%E5%B9%B3%E5%8F%B0%E9%80%B2%E5%BA%A6/backlog.json)（13 / 13 項已全數完工！） |
| **GitHub Pages 發布** | 詳見 [DEPLOY_GITHUB_PAGES.md](file:///c:/Users/user/OneDrive/Desktop/%E7%89%B9%E6%AE%8A%E9%81%B8%E6%9D%90%E5%B9%B3%E5%8F%B0%E9%80%B2%E5%BA%A6/DEPLOY_GITHUB_PAGES.md)（免裝 Git 也能 2 分鐘上架） |

### 各階段進度一覽表

| 階段 | 名稱 | 狀態 | 進度 | 完成／更新時間 |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 1** | 開發骨架建置與公開連結爬蟲 | ✅ 已完成 | 4 / 4 | 2026-12-25 15:43 |
| **Phase 2** | 資料夾分類整理與文件補齊 | ✅ 已完成 | 3 / 3 | 2026-12-25 15:51 |
| **Phase 3** | Supabase 資料庫建表、RLS 與私有儲存桶 | ✅ 已完成 | 5 / 5 | 2026-12-25 16:29 |
| **Phase 4** | `web/` 前端正式串接 Supabase | ✅ 已完成 | 6 / 6 | 2026-12-26 00:27 |
| **Phase 5** | 網站核心功能擴充與版面體驗優化（志願與備審、並排比較、Q&A、連結分類） | ✅ 已完成 | 4 / 4 | 2026-12-26 00:50 |
| **Phase 6** | 進階升學工具與實測修復（簡稱／台臺搜尋、動態篩選、日程倒數 `.ics`、6 校系／撞期防呆） | ✅ 已完成 | 5 / 5 | 2026-12-26 22:22 |
| **Phase 7** | 正式資料匯入與上架後認證設定 | 📋 待辦 | 0 / 4 | 待正式資料與部署階段 |

---

## 二、本次新完工的功能重點（Phase 6）

- [x] **簡章搜尋支援校名簡稱與「台／臺」異體字**（`web/js/app.js`）：輸入 `臺科`、`台科大`、`北科`、`北商`、`資管` 等都能直接命中。
- [x] **簡章篩選學年度／管道／學群動態同步**（`web/js/app.js`）：未來資料庫匯入更多職群與學年度時自動出現。
- [x] **重要日程倒數計時器與行事曆匯出 `.ics`**（`web/js/planner.js`、`web/index.html`）：內建 116 學年度技專聯招會已公告時程、首頁最近截止倒數提示條、支援新增個人面試提醒並一鍵匯出 `.ics`。
- [x] **志願防呆（116 學年度聯招 6 校系上限＋面試撞期警示）與報名費／個人備忘**（`web/js/planner.js`）：各收藏校系可直接填寫面試日期、預估報名費與備忘，自動偵測同日撞期並加總報名費。
- [x] **窄螢幕／手機版防溢出修正**（`web/index.html`）與**進度看板手機區網 QR Code 連線**（`server.mjs`、`index.html`）。

---

## 三、如何用手機查看這個進度網頁？

1. **方式一（同 Wi-Fi 區網直連，最簡單、手機改完直接存進電腦）**：
   - 在本資料夾啟動 `node server.mjs`（已改為監聽 `0.0.0.0`）。
   - 在電腦瀏覽器開啟 `http://127.0.0.1:8080`，點右上角 **「📱 手機觀看」** 掃描 QR Code（或直接輸入終端機顯示的 `http://192.168.x.x:8080`）。
   - 若連不上，檢查電腦與手機是否連同一個 Wi-Fi，並在 Windows 防火牆允許 Node.js 私人網路連線。
2. **方式二（出門在外用 4G／5G 也能看）**：
   - **臨時公開網址（免註冊）**：本機開好 `node server.mjs` 後，另外執行 `cloudflared tunnel --url http://127.0.0.1:8080`（免費 Cloudflare Tunnel）即可獲得 `https://xxx.trycloudflare.com` 手機直連網址。
   - **永久免費雲端網址**：將本資料夾推上 GitHub 後啟用 **GitHub Pages** 或 **Vercel**（免費 HTTPS，隨時隨地打開就能看進度，瀏覽器會用 `localStorage` 保存筆記）。
