# Cadenza Brand Guidelines

版本：**V1.7.1 — Cadenza Brand Edition**  
設計語言：Frosted Modular · Mist Edition  
歷史前身名稱：StudyOS（保留於歷史版本紀錄與內部資料識別碼）

---

## 1. 品牌定位與名稱

- **正式品牌名稱**：`Cadenza`（大小寫固定為 `Cadenza`，不得寫作 `CADENZA`、`cadenza` 或 `CadenzaOS`）。
- **核心概念**：按照自己的節奏學習，建立屬於自己的知識體系。
- **英文品牌理念**：`Learn at your own rhythm.`
- **語氣與性格**：現代、理性、精緻、簡潔、具科技感；建立獨立品牌識別，不模仿特定硬體作業系統命名或具象書本／卡通教育平台視覺。
- **標語使用規則**：品牌標語僅用於品牌文件、專案介紹或獨立宣傳場景，**不加入日常操作頁面的 Header、導覽列或主要工作區**。

---

## 2. 正式 Logo：Dot C

- **構成**：於 `32×32` 向量畫布中，由 7 枚呈 42° 等角排列的幾何圓點構成開放式抽象 **C**，右側保有清晰 112° 開口與負空間，避免視覺上被誤認為 Loading Spinner。
- **節奏與焦點**：6 枚中性冷灰圓點（`r="2.40"`）代表穩定的知識累積與學習節奏；右上方單一 Mist Teal 領拍節點（`r="2.65"`）引導視線朝字標延伸。
- **靜態原則**：禁止對 Dot C 套用旋轉、脈衝、呼吸燈或任何 Loading 類動畫。

### 向量母檔（`viewBox="0 0 32 32"`）

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <circle cx="16.64" cy="6.30" r="2.40" fill="var(--text)"/>
  <circle cx="10.49" cy="9.70" r="2.40" fill="var(--text)"/>
  <circle cx="8.20" cy="16.00" r="2.40" fill="var(--text)"/>
  <circle cx="10.49" cy="22.30" r="2.40" fill="var(--text)"/>
  <circle cx="16.64" cy="25.70" r="2.40" fill="var(--text)"/>
  <circle cx="23.48" cy="24.12" r="2.40" fill="var(--text)"/>
  <circle cx="23.48" cy="7.88" r="2.65" fill="var(--brand-accent)"/>
</svg>
```

---

## 3. 色彩與單一點綴原則

嚴格沿用 Frosted Modular · Mist Edition 既有 Token，**不新增品牌色，不使用漸層、噪點、發光或複雜陰影**：

| 場景 | 主要節點（6 枚） | 品牌節點（1 枚） | 背景基底 |
| :--- | :--- | :--- | :--- |
| 淺色 Header / 淺色分頁 | `#151B20`（`--text`） | `#58918F`（`--brand-accent`） | `#E9EDF2`（`--bg`） |
| 深色 Header / 深色分頁 | `#F0F2F4`（`--text`） | `#80AAA7`（`--brand-accent`） | `#1C1E21`（`--bg`） |
| PWA / Apple App Icon | `#F0F2F4` | `#80AAA7` | `#1C1E21`（冷石墨滿版實底） |

---

## 4. Header 品牌區與字標規格

- **無外框呈現**：Header 中的 Dot C 為無外框獨立圖形，不套用深色方框底板或陰影。
- **字標（`Cadenza`）**：沿用既有系統無襯線字體（`var(--sans)`），字重 `620`（Semibold）、字距 `-0.022em`、`line-height: 1`，與 Dot C 精確垂直置中。
- **響應式尺寸**：
  - 桌面／iPad（`>= 768px`）：Logo `26×26px`、字級 `16.5px`、間距 `8px`。
  - 手機（`360–767px`）：Logo `24×24px`、字級 `15.5px`、間距 `7px`、Header 左內距 `14px`。
  - 極窄手機（`<= 359px`）：Logo `22×22px`、字級 `15px`、間距 `6px`（**不隱藏 Logo**）。

---

## 5. 全平台圖示資源規格

所有圖示均由同一份 Dot C 向量母檔產出，檔名與路徑維持既有設定：

| 檔案 | 尺寸 | 規格說明 |
| :--- | :--- | :--- |
| `favicon.svg` | 向量（`32×32`） | 無底板透明背景，內建 `prefers-color-scheme: dark` 深淺色自動適配 |
| `icon-192.png` | `192×192` | 冷石墨 `#1C1E21` 滿版實底，Dot C 居中約 74% 比例 |
| `icon-512.png` | `512×512` | 冷石墨 `#1C1E21` 滿版實底，Dot C 居中約 74% 比例 |
| `icon-maskable-512.png` | `512×512` | 冷石墨 `#1C1E21` 滿版實底，Dot C 居中 66% 比例，完整落於中央直徑 80% 圓形安全區 |
| `apple-touch-icon.png` | `180×180` | 冷石墨 `#1C1E21` 滿版不透明方形底，不預先繪製系統圓角 |

---

## 6. 安全留白與使用禁令

- **最小安全留白**：Logo 周圍至少保留相當於單一節點直徑（畫布約 `15%`）的淨空區。
- **禁止事項**：
  - 不得任意拉伸、壓扁、旋轉或鏡像翻轉 Dot C。
  - 不得將多個節點同時改為品牌色，亦不得更換為非 Mist Edition 色票。
  - 不得加上外發光、彩色漸層、陰影浮雕或 Loading 旋轉動畫。
  - 不得在 Header 品牌區附加標語、版本號或促銷徽章。

---

## 7. 舊品牌 StudyOS 相容性保留規則

為確保既有使用者本機資料、雲端同步與已安裝 PWA 零中斷升級，**嚴禁**無差別全域替換以下內部識別碼：

- GitHub Repository 與既有部署網址（`abin4ni.github.io`）。
- Firebase 專案設定、集合與文件路徑。
- `localStorage` / `sessionStorage` keys（如 `studyos-theme`、`studyos-learning-v1`、`studyos-intro-seen`、`course-tracker-v1`）。
- IndexedDB 名稱、`syncJournal`、資料結構與 JSON 匯入／匯出相容欄位。
- `manifest.json` App Identity（`id: "./"`、`start_url: "./"`、`scope: "./"`）與既有 JS 檔名（`studyos-intro.js`、`studyos-review-pdf.js`）。
- 歷史版本紀錄文件（`DESIGN.md`、`HANDOFF.md` 中既有 V1.0–V1.7.0 條目）。

---

## 8. 商標使用提醒

本文件僅定義專案現階段之產品設計與識別規範。若未來規劃公開商業化、上架應用程式商店或進行品牌註冊，須另行完成 **Cadenza** 相關類別之商標檢索與權利確認。
