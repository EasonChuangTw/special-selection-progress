/**
 * 特殊選才資訊與交叉查榜平台 — 進度追蹤與待辦發想資料檔
 * 連結來源對話框：c2ea205b-ec8a-4e8c-930a-09d4cbd1408f（建立特殊選才資訊與交叉查榜平台開發骨架）
 * 最後同步時間：2026-12-26 22:22 (UTC+8)
 */
window.PROGRESS_DATA = {
    project: {
        name: "特殊選才資訊與交叉查榜平台",
        subtitle: "Special Selection Hub · 開發進度與功能規劃看板",
        projectPath: "c:\\Users\\user\\OneDrive\\Desktop\\特殊選材平台",
        trackerPath: "c:\\Users\\user\\OneDrive\\Desktop\\特殊選材平台進度",
        previewUrl: "https://easonchuangtw.github.io/special-selection-hub/",
        lastSyncedAt: "2026-12-29 16:50 (UTC+8)"
    },
    linkedConversation: {
        id: "c2ea205b-ec8a-4e8c-930a-09d4cbd1408f",
        title: "建立特殊選才資訊與交叉查榜平台開發骨架",
        uri: "conversation://c2ea205b-ec8a-4e8c-930a-09d4cbd1408f",
        transcriptPath: "C:\\Users\\user\\.gemini\\antigravity\\brain\\c2ea205b-ec8a-4e8c-930a-09d4cbd1408f\\.system_generated\\logs\\transcript.jsonl",
        lastStepIndex: 192,
        totalSteps: 193,
        latestMilestone: "🎉 100% 全部階段完工＋Impeccable 設計打磨升級！主站與進度看板統一採用「溫潤紙感 × 松青嵐」Operate 設計系統，具備雙站手機底部導覽列、2,692 筆 113～116 真實官方簡章、真實趨勢圖與完整鍵盤焦點／無障礙細節。",
        recentActivity: [
            { time: "2026-12-25 15:43", event: "完成開發骨架、爬蟲實測（10 筆公開連結）與 .gitignore / .env.example" },
            { time: "2026-12-25 15:51", event: "資料夾分類完成，原始原型歸檔至 reference/ 並補齊各目錄 README" },
            { time: "2026-12-25 15:58", event: "完成 db/ 四支 SQL 建表、RLS、私有儲存桶與權限驗證腳本" },
            { time: "2026-12-25 16:29", event: "於 Supabase 跑完 SQL 並修復防提權觸發器 SECURITY INVOKER 漏洞，5 項驗證全數通過" },
            { time: "2026-12-26 00:24", event: "完成 .env 設定並將 web/ 全面串接 Supabase Auth、Storage 與 RLS" },
            { time: "2026-12-26 00:50", event: "來源對話框完成 Phase 5：志願與備審分頁、校系並排比較、備審檢核表、Q&A、公開連結分類篩選與資格比對預設範例" },
            { time: "2026-12-26 22:36", event: "完成 Phase 6：簡稱／台臺搜尋、日程倒數 .ics、6 校系／撞期防呆、管理員 CSV 拖曳批次匯入、專屬 SVG Logo 與 Duotone 圖示美化" },
            { time: "2026-12-27 00:23", event: "完成「趨勢與經驗」分頁、公開連結最後抓取時間與雙網站 GitHub Pages 上線" },
            { time: "2026-12-28 20:01", event: "完成 scraper/ 完整資料管線：抓取 JCTV 113～116 學年度共 2,692 筆官方簡章（UTF-8 BOM CSV + JSON）、建立 sync_brochures.py 與去識別化腳本" },
            { time: "2026-12-28 23:42", event: "完成 100% 大改版：護眼松青嵐×米白紙感配色、手機底部 5 鍵 App 導覽列、2,692 筆真實官方簡章高速分頁載入與真實 113–116 趨勢圖、Vercel 雲端設定" },
            { time: "2026-12-29 16:50", event: "完成 Impeccable 雙站設計健檢與打磨：重構簡章卡片閱讀層級、手機第一屏可折疊官方連結、修復趨勢圖動態格線、統一進度看板松青嵐主題＋手機底部導覽列與無障礙焦點細節" }
        ]
    },
    compliance: [
        { label: "模組目錄分離（scraper / db / web / data / reference）", ok: true },
        { label: "爬蟲採顯式 for 迴圈，未過度封裝或引入 sys", ok: true },
        { label: "金鑰僅存 .env 且排除 Git，前端僅讀公開欄位", ok: true },
        { label: "模擬樣本明確標示非官方，絕不偽裝正式簡章或榜單", ok: true },
        { label: "未通過審核（status != 'approved'）嚴禁查詢交叉查榜", ok: true },
        { label: "學生證存於私有 Storage Bucket（5MB 限圖片，Signed URL 檢視）", ok: true }
    ],
    phases: [
        {
            id: "phase-1",
            code: "PHASE 1",
            title: "開發骨架建置與公開連結爬蟲",
            status: "done",
            owner: "scraper/ · web/ · config",
            completedAt: "2026-12-25 15:43",
            summary: "建立專案基礎架構、Python 公開招生連結爬蟲與本機無相依開發伺服器。",
            deliverables: [
                "scraper/scraper.py",
                "scraper/requirements.txt",
                "data/special_links.csv",
                ".gitignore",
                ".env.example",
                "web/dev-server.mjs"
            ],
            tasks: [
                {
                    id: "p1-1",
                    title: "建立 scraper/scraper.py 與 requirements.txt",
                    status: "done",
                    detail: "使用 requests + BeautifulSoup 與顯式 for 迴圈抓取技專校院特殊選才公開連結，去重並清理換行空白。"
                },
                {
                    id: "p1-2",
                    title: "實測執行爬蟲並產出 data/special_links.csv",
                    status: "done",
                    detail: "驗證 UTF-8 with BOM 編碼、欄位「標題,網址」、成功抓取 10 筆 116 學年度官方連結。"
                },
                {
                    id: "p1-3",
                    title: "建立 web/ 前端模組骨架與本機開發伺服器",
                    status: "done",
                    detail: "拆分 index.html、css/styles.css、js/app.js、js/mock-data.js，並以 Node.js dev-server.mjs 提供服務。"
                },
                {
                    id: "p1-4",
                    title: "建立 .gitignore 與 .env.example",
                    status: "done",
                    detail: "嚴格排除 .env、__pycache__、uploads/、student_ids/ 與測試圖檔／PDF。"
                }
            ]
        },
        {
            id: "phase-2",
            code: "PHASE 2",
            title: "資料夾分類整理與文件補齊",
            status: "done",
            owner: "專案根目錄 · reference/",
            completedAt: "2026-12-25 15:51",
            summary: "依職責整理專案目錄，將初始檔案無損歸檔至 reference/ 並撰寫各模組 README。",
            deliverables: [
                "README.md",
                "scraper/README.md",
                "db/README.md",
                "web/README.md",
                "reference/scraper.py",
                "reference/special_selection_hub.html"
            ],
            tasks: [
                {
                    id: "p2-1",
                    title: "原始參考檔案歸檔至 reference/",
                    status: "done",
                    detail: "完整保留原始 scraper.py 與 special_selection_hub.html 未修改，避免與正式開發目錄混淆。"
                },
                {
                    id: "p2-2",
                    title: "補齊根目錄與各子目錄 README.md",
                    status: "done",
                    detail: "記錄目錄結構、執行指令與安全規範。"
                },
                {
                    id: "p2-3",
                    title: "重測本機伺服器靜態資源與 CSV 路由",
                    status: "done",
                    detail: "/、CSS、JS 與 /data/special_links.csv 皆回傳 HTTP 200。"
                }
            ]
        },
        {
            id: "phase-3",
            code: "PHASE 3",
            title: "Supabase 資料庫建表、RLS 與私有儲存桶",
            status: "done",
            owner: "db/ · Supabase",
            completedAt: "2026-12-25 16:29",
            summary: "設計並於 Supabase 實際部署 5 張資料表、RLS 權限防護、私有學生證儲存桶，並通過自動化權限測試。",
            deliverables: [
                "db/001_schema.sql",
                "db/002_rls_and_policies.sql",
                "db/003_storage_policies.sql",
                "db/verify_permissions.sql",
                ".env（本機，不入 Git）"
            ],
            tasks: [
                {
                    id: "p3-1",
                    title: "建立 5 張核心資料表與註冊觸發器（001_schema.sql）",
                    status: "done",
                    detail: "包含 profiles、student_verifications、public_links、brochures（含 GIN 索引）、cross_admissions。"
                },
                {
                    id: "p3-2",
                    title: "設定 RLS、防自行提權與審核 RPC（002_rls_and_policies.sql）",
                    status: "done",
                    detail: "建立 is_admin()、is_approved_student()、admin_set_verification_status() 與自動同步觸發器。"
                },
                {
                    id: "p3-3",
                    title: "建立學生證私有儲存桶規則（003_storage_policies.sql）",
                    status: "done",
                    detail: "建立 public=FALSE 的 student-id-verifications 儲存桶，限制 5MB 與 jpeg/png/webp。"
                },
                {
                    id: "p3-4",
                    title: "執行 verify_permissions.sql 並修復防提權漏洞",
                    status: "done",
                    detail: "自動化測試成功抓出 SECURITY DEFINER 權限漏洞，改為 SECURITY INVOKER 後 5 項狀態切換測試全數 Success。"
                },
                {
                    id: "p3-5",
                    title: "建立 Supabase 免費專案（Asia-Pacific）與本機 .env",
                    status: "done",
                    detail: "已填入 Project URL 與 anon/publishable key，未暴露任何敏感金鑰。"
                }
            ]
        },
        {
            id: "phase-4",
            code: "PHASE 4",
            title: "web/ 前端正式串接 Supabase",
            status: "done",
            owner: "web/",
            completedAt: "2026-12-26 00:27",
            summary: "將前端由模擬原型升級為真實 Supabase Auth、Storage、RLS 串接，並啟動本機預覽驗證通過。",
            deliverables: [
                "web/dev-server.mjs",
                "web/index.html",
                "web/js/app.js",
                "web/README.md"
            ],
            tasks: [
                {
                    id: "p4-1",
                    title: "dev-server.mjs 讀取 .env 並提供安全 /api/config",
                    status: "done",
                    detail: "僅回傳公開之 SUPABASE_URL、SUPABASE_ANON_KEY 與儲存桶名稱，絕不回傳 service_role。"
                },
                {
                    id: "p4-2",
                    title: "串接 Supabase Auth 與 profiles 審核狀態同步",
                    status: "done",
                    detail: "支援帳號註冊、登入、登出與即時讀取 role / verification_status。"
                },
                {
                    id: "p4-3",
                    title: "串接私有學生證上傳與補件流程",
                    status: "done",
                    detail: "前端檢查格式與 5MB 上限，上傳至 student-id-verifications/<user_id>/ 並寫入待審佇列。"
                },
                {
                    id: "p4-4",
                    title: "串接管理員人工審核後台與 Signed URL 檢視",
                    status: "done",
                    detail: "僅 admin 可開啟，透過 60 秒私密 Signed URL 檢視學生證並切換 pending / approved / rejected。"
                },
                {
                    id: "p4-5",
                    title: "串接交叉查榜與歷年簡章即時查詢",
                    status: "done",
                    detail: "前後端雙重檢查查榜權限；資料庫無正式簡章時顯示空狀態並提供明確標示非官方的預覽開關。"
                },
                {
                    id: "p4-6",
                    title: "啟動 http://127.0.0.1:8000 並完成瀏覽器實測",
                    status: "done",
                    detail: "顯示綠色「已連線 Supabase」、載入 10 筆官方連結、全站無 Console/Network 錯誤。"
                }
            ]
        },
        {
            id: "phase-5",
            code: "PHASE 5",
            title: "網站核心功能擴充與版面體驗優化",
            status: "done",
            owner: "web/（來源對話框已完工）",
            completedAt: "2026-12-26 00:50",
            summary: "完成 Google 登入入口、志願與備審分頁、校系並排比較、備審檢核表、Q&A、公開連結分類篩選與資格比對預設範例，瀏覽器實測零錯誤。",
            deliverables: [
                "web/css/styles.css",
                "web/index.html",
                "web/js/app.js",
                "web/js/mock-data.js",
                "web/js/planner.js"
            ],
            tasks: [
                {
                    id: "p5-1",
                    title: "支援 Google 帳號登入入口、任意個人 Email 註冊與白話錯誤提示",
                    status: "done",
                    detail: "不限學生信箱即可使用一般功能；交叉查榜仍嚴格維持需上傳學生證且審核通過。"
                },
                {
                    id: "p5-2",
                    title: "第一輪版面視覺優化（毛玻璃導覽列、Hero 統計卡、3 步驟解鎖卡）",
                    status: "done",
                    detail: "並支援鍵盤快捷鍵（/ 快速搜尋、Esc 關閉彈窗）與回到頂部浮動按鈕。"
                },
                {
                    id: "p5-3",
                    title: "新增「志願與備審」分頁（收藏、並排比較表、備審檢核表、Q&A）",
                    status: "done",
                    detail: "免登入即可收藏志願、一鍵複製志願整理給師長、勾選備審清單看進度條。"
                },
                {
                    id: "p5-4",
                    title: "升級「歷年簡章」與「資格比對」（公開連結分類、預設範例、缺口建議）",
                    status: "done",
                    detail: "加入 3 組常見背景範例與契合度進度條，並提供管理員後台新增簡章表單。"
                }
            ]
        },
        {
            id: "phase-6",
            code: "PHASE 6",
            title: "進階升學工具、CSV 批次匯入與全站圖示美化",
            status: "done",
            owner: "web/ · 進度看板同步製作",
            completedAt: "2026-12-26 22:36",
            summary: "完成簡稱／台臺搜尋、動態篩選、116 聯招日程倒數與 .ics 匯出、6 校系上限與面試撞期防呆、管理員 CSV 拖曳批次匯入、全站 Duotone Icon 與專屬 SVG Logo／Favicon 美化，以及進度看板 GitHub Pages 發布準備。",
            deliverables: [
                "web/favicon.svg",
                "web/index.html",
                "web/js/app.js",
                "web/js/planner.js",
                "web/js/csv-importer.js",
                "進度看板 DEPLOY_GITHUB_PAGES.md + favicon.svg"
            ],
            tasks: [
                {
                    id: "p6-1",
                    title: "簡章搜尋支援校名簡稱（臺科／北科／北商／資管）與「台／臺」異體字",
                    status: "done",
                    detail: "修正實測搜尋「臺科」回傳 0 筆的問題，支援 20 組常見校系簡稱與異體字統一比對。"
                },
                {
                    id: "p6-2",
                    title: "簡章篩選「學年度／管道／學群」改為動態同步產生",
                    status: "done",
                    detail: "保留既有選項並自動偵測資料庫新增的學群與學年度，未來匯入更多職群免改前端程式碼。"
                },
                {
                    id: "p6-3",
                    title: "重要日程倒數計時器與行事曆匯出（.ics）",
                    status: "done",
                    detail: "內建 116 學年度 JCTV 官方公告時程、首頁最近截止倒數條、支援自訂日程與一鍵下載 .ics。"
                },
                {
                    id: "p6-4",
                    title: "面試撞期偵測、「116 聯招最多 6 校系」防呆與報名費／個人備忘",
                    status: "done",
                    detail: "各志願卡可直接填寫面試日期、報名費與備忘，超過 6 個聯招志願或面試同日會跳紅色警示並自動加總費用。"
                },
                {
                    id: "p6-5",
                    title: "修正窄螢幕／手機版排版、720p 註冊視窗與手機版審核後台卡片 RWD",
                    status: "done",
                    detail: "主網站與進度看板完成行動版防溢出，後台審核佇列於手機自動改為卡片式排版。"
                },
                {
                    id: "p6-6",
                    title: "建立管理員後台「CSV 拖曳批次匯入簡章與榜單」工具（csv-importer.js）",
                    status: "done",
                    detail: "支援下載 UTF-8 BOM 範本檔、拖曳解析 CSV、匯入前逐列格式驗證預覽、官方核實勾選與批次寫入 Supabase。"
                },
                {
                    id: "p6-7",
                    title: "專屬漸層 SVG Logo／Favicon、全站 Duotone Icon 美化與 SEO Meta",
                    status: "done",
                    detail: "主網站與進度看板換上專屬漸層品牌 SVG Logo／Favicon，升級彩色 Duotone 分頁圖示並補齊 Open Graph。"
                },
                {
                    id: "p6-8",
                    title: "補上「忘記密碼」重設信功能與頁尾學生證個資銷毀聲明",
                    status: "done",
                    detail: "登入視窗新增 Supabase resetPasswordForEmail 流程，頁尾明確標示私有加密儲存與定期銷毀原圖。"
                },
                {
                    id: "p6-9",
                    title: "進度看板支援 GitHub Pages 4G 手機永久觀看與同 Wi-Fi QR Code",
                    status: "done",
                    detail: "已正式上線至 https://easonchuangtw.github.io/special-selection-progress/。"
                },
                {
                    id: "p6-10",
                    title: "新增「趨勢與經驗」分頁（歷年名額趨勢圖＋落點分析＋面試考古題分享牆）與公開連結抓取時間",
                    status: "done",
                    detail: "建立 web/js/community.js 與 data/links-meta.json，並將主網站靜態手機預覽版上架至 GitHub Pages（不含任何 .env 金鑰）。"
                }
            ]
        },
        {
            id: "phase-7",
            code: "PHASE 7",
            title: "正式資料匯入、護眼大改版與上架部署準備",
            status: "done",
            owner: "scraper/ · web/ · Vercel/GitHub Pages",
            completedAt: "2026-12-28 23:42（全數完成 4 / 4）",
            summary: "已完成 2,692 筆 113～116 官方簡章接入、真實統計趨勢圖、護眼松青嵐×溫潤紙感全面改版與手機底部 App 導覽列、Vercel /api/config 雲端部署檔，並同步上線至 GitHub Pages！",
            deliverables: [
                "scraper/scrape_brochures.py → 2,692 筆官方簡章",
                "scraper/sync_public_links.py + sync_brochures.py + prepare_cross_admissions.py",
                "web/ 護眼改版 + 手機底部導覽 + 真實趨勢圖",
                "vercel.json + api/config.js + web/sitemap.xml"
            ],
            tasks: [
                {
                    id: "p7-1",
                    title: "建立公開招生連結匯入腳本（CSV → public.public_links）",
                    status: "done",
                    detail: "已建立 scraper/sync_public_links.py（顯式 for 迴圈、不寫死金鑰），自動更新 data/links-meta.json 並支援一鍵 upsert 至 Supabase。"
                },
                {
                    id: "p7-2",
                    title: "擴充爬蟲並產出 113～116 官方簡章（2,692 筆）與 Supabase 同步腳本",
                    status: "done",
                    detail: "建立 scraper/scrape_brochures.py 下載解析 JCTV 113–116 官方簡章 Excel，產出 2,692 筆 10 大學群正式簡章（UTF-8 BOM CSV + JSON）與 sync_brochures.py。"
                },
                {
                    id: "p7-3",
                    title: "建立交叉查榜資料強制去識別化遮罩與匯入流程",
                    status: "done",
                    detail: "建立 scraper/prepare_cross_admissions.py（自動將姓名遮罩為「陳○宇」、建立空白範本、.gitignore 排除未遮罩原檔），支援批次寫入 public.cross_admissions。"
                },
                {
                    id: "p7-4",
                    title: "前端接入 2,692 筆官方簡章、護眼與手機改版及 Vercel／GitHub Pages 上線",
                    status: "done",
                    detail: "完成護眼松青嵐×紙感配色與手機底部 5 鍵導覽列、2,692 筆官方簡章分頁載入與真實趨勢圖、vercel.json + api/config.js + sitemap.xml，並同步推送至雙 GitHub Pages（電腦與手機實測零錯誤）。"
                }
            ]
        }
    ],
    defaultBacklog: [
        {
            id: "bug-1",
            title: "【實測發現】簡章搜尋支援校名簡稱（臺科／北科／北商）與「台／臺」異體字",
            category: "modify",
            priority: "high",
            status: "done",
            source: "ai",
            note: "已完成！已於 web/js/app.js 加入校名／科系簡稱對照表與台／臺統一比對，搜尋「臺科」「台科大」「北科」「資管」均可即時命中。"
        },
        {
            id: "bug-2",
            title: "【實測發現】極窄螢幕／手機版 Header、分頁列與 Hero 統計卡橫向溢出修正",
            category: "modify",
            priority: "medium",
            status: "done",
            source: "ai",
            note: "已完成！調整 web/index.html 頂部標題 truncate、min-w-0 與 Hero 統計卡 RWD 寬度，避免窄螢幕橫向溢出。"
        },
        {
            id: "idea-1",
            title: "重要日程倒數計時器與行事曆匯出（.ics）",
            category: "feature",
            priority: "high",
            status: "done",
            source: "ai",
            note: "已完成！內建 116 學年度技專聯招官方公告時程、首頁最近截止倒數條、支援新增個人日程與一鍵下載 .ics 匯入 Google／Apple 行事曆。"
        },
        {
            id: "idea-2",
            title: "面試撞期與「116 學年度最多選報 6 校系」防呆檢查",
            category: "feature",
            priority: "high",
            status: "done",
            source: "ai",
            note: "已完成！於「志願與備審」自動計算四技二專聯招志願額度（超過 6 系跳紅字警示），並於同日面試自動顯示撞期警告。"
        },
        {
            id: "idea-6",
            title: "各志願個人備忘與報名費用試算表",
            category: "feature",
            priority: "low",
            status: "done",
            source: "ai",
            note: "已完成！每個收藏校系卡可直接填寫面試日期、預估報名費與個人備忘，自動加總總費用並同步顯示於並排比較表與文字複製整理。"
        },
        {
            id: "mod-1",
            title: "簡章篩選「學年度／學群」改為動態產生，支援更多職群",
            category: "modify",
            priority: "high",
            status: "done",
            source: "ai",
            note: "已完成！web/js/app.js 新增 syncDynamicFilterOptions()，依資料庫與簡章清單自動擴充學年度、招生管道與學群選項。"
        },
        {
            id: "idea-3",
            title: "管理員後台「CSV 拖曳批次匯入簡章與榜單」工具",
            category: "data",
            priority: "high",
            status: "done",
            source: "ai",
            note: "已完成！建立 web/js/csv-importer.js，支援拖曳上傳 CSV、下載 UTF-8 BOM 範本檔、匯入前欄位驗證預覽、官方核實勾選與批次寫入 brochures / cross_admissions。"
        },
        {
            id: "idea-4",
            title: "學長姐面試考古題與備審經驗分享牆",
            category: "feature",
            priority: "medium",
            status: "done",
            source: "ai",
            note: "已完成！建立 web/js/community.js 與「趨勢與經驗」分頁，支援學群篩選、關鍵字搜尋、匿名投稿面試題目與心得及一鍵複製分享。"
        },
        {
            id: "idea-5",
            title: "歷年名額與錄取標準變化趨勢圖（落點分析）",
            category: "feature",
            priority: "medium",
            status: "done",
            source: "ai",
            note: "已完成！於「趨勢與經驗」視覺化呈現 113～116 學年度各學群名額與審查比重變化，並提供互動式夢幻／目標／安全落點區間分析。"
        },
        {
            id: "mod-2",
            title: "修正小螢幕下註冊 Modal 捲動與手機版審核後台表格排版",
            category: "modify",
            priority: "medium",
            status: "done",
            source: "ai",
            note: "已完成！精簡登入／註冊 Modal 間距適配 720p 視窗，並於管理員審核後台新增手機版卡片式 RWD 呈現（#admin-verification-cards）。"
        },
        {
            id: "mod-3",
            title: "補上「忘記密碼／重寄驗證信」與頁尾個資及學生證銷毀聲明",
            category: "launch",
            priority: "medium",
            status: "done",
            source: "ai",
            note: "已完成！登入表單新增「忘記密碼？」寄送 Supabase 重設密碼信功能，頁尾補上學生證私有加密儲存與定期銷毀原圖聲明。"
        },
        {
            id: "mod-4",
            title: "公開連結區顯示「爬蟲最後更新時間」",
            category: "modify",
            priority: "low",
            status: "done",
            source: "ai",
            note: "已完成！scraper/sync_public_links.py 自動產出 data/links-meta.json，主網站公開連結區即時顯示「最後抓取時間」（同時支援 Supabase 與靜態手機版）。"
        },
        {
            id: "mod-5",
            title: "補齊 SEO Meta、Favicon 與 LINE／Discord 分享預覽卡（Open Graph）＋全站 Icon 美化",
            category: "launch",
            priority: "low",
            status: "done",
            source: "ai",
            note: "已完成！打造專屬松青嵐漸層品牌 SVG Logo／Favicon（主網站與進度看板各一），升級導覽列為 Phosphor Duotone 彩色圖示，並補齊 Open Graph 與 SEO Meta。"
        }
    ]
};
