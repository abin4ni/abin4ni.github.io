---
version: alpha
name: StudyOS
description: "繁體中文備考、排課與試卷檢討工具"
colors:
  primary: "#151B20"
  background: "#E9EDF2"
  surface: "#FBFCFD"
  text: "#151B20"
  capsule-selected: "#CDD7E0"
  brand-accent-text: "#356B6D"
  brand-accent: "#58918F"
  brand-accent-subtle: "#DFECEB"
  calendar-selected: "#DCE3E7"
  calendar-today: "#DFECEB"
  dark-background: "#1C1E21"
  dark-surface: "#292C30"
  dark-secondary-surface: "#35393E"
  dark-selected-surface: "#40454C"
  dark-border: "#3A3F45"
  dark-primary: "#E0E4E8"
  dark-primary-text: "#252B31"
  dark-accent: "#80AAA7"
  dark-accent-subtle: "#233234"
  dark-text: "#F0F2F4"
  dark-text-secondary: "#A7ADB5"
  dark-text-tertiary: "#929AA4"
typography:
  body:
    fontFamily: "Geist, system-ui, PingFang TC, Microsoft JhengHei, LINE Seed TW, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.58
rounded:
  sm: "6px"
  row: "8px"
  md: "12px"
  lg: "16px"
  card: "24px"
  pill: "999px"
spacing:
  compact: "8px"
  light-card-gap: "14px"
  control-gap: "12px"
  section-gap: "16px"
components:
  button: {}
  dialog: {}
  field: {}
---

# StudyOS 介面約定

**StudyOS — Frosted Modular V1.3**

StudyOS 用於繁體中文排課、知識點複習、整卷作答與逐題檢討。以試卷原題號、日期與作答狀態組織資訊。手機先露出下一個可執行動作，寬版用額外空間並排內容與清單。

採用柔和模組化介面（Soft Modular），沿用 Apple 原生 App 的視覺層次與操作習慣。首頁以摘要呈現，點擊模組再揭露詳細資訊及操作。以分組和留白維持清晰層次，減少裝飾、重複資訊及卡片嵌套。

## 注意力與工作流

- 設計前先定義使用者當下的任務、目前所在的步驟，以及下一個最可能採取的動作。
- 同一畫面、同一步驟，最多讓三個項目同時爭取視線。通常用一個主要焦點，搭配最多兩項支援資訊或次要操作。頁面可以容納更多內容，透過分組、留白、字重與對比建立主次。
- 依工作順序安排資訊。把做決定所需的內容放在操作附近，進階設定、補充說明與歷史紀錄放在容易找到的次級位置。錯誤、未儲存狀態或交卷確認出現時，視覺優先順序應隨當下任務調整。
- 驗收時先看手機首屏，再看 iPad 與桌面。進入畫面後，應能快速回答「我在哪一步？」「現在要看什麼？」「接下來可以做什麼？」

### StudyOS 的應用例

- **今日頁**依當天課程、備考和任務的狀態安排主焦點，讓其他摘要維持容易掃讀。
- **整卷作答**時，題幹與選項是閱讀焦點，「下一題」是主要操作。題號、進度與 △ 保持可見，視覺份量比題目低。

## 淺色主題

配色方法與對比驗收參考本機共用設計資源 `D:\Github\Design-System\COLOR_DESIGN.md`。網站建置與執行可獨立運作。StudyOS 的實際色票、語意 Token、玻璃材質、動畫和元件規範以本文件為準，既有設計優先沿用。

- 基底使用冰霧銀灰 `#E9EDF2`。StudyOS 中性色使用冷白 `#FBFCFD`、正文 `#151B20`、輔助文字 `#56616C` 與細框 `#DCE3E7`。卡片、搜尋及導覽保留玻璃層次。
- 主要導覽及分段控制的選取膠囊一律以冷灰玻璃填色，以 `#CDD7E0` 為設計參考。品牌點綴改採 StudyOS 專屬 **Mist Teal**（`--brand-accent-text: #356B6D`、`--brand-accent: #58918F`、`--brand-accent-subtle: #DFECEB`；Dark Accent `#80AAA7` 留待 V1.7-B），維持約 97% 中性灰白與 3% 極少量點綴。膠囊選取、品牌點綴與語意色各用獨立 token。
- 月曆和週曆的日期選取使用柔和冷灰底與短底線。今天的日期圓標與「今天」按鈕使用 Mist Teal 淡底 `#DFECEB` 搭配 `#356B6D` 文字（4.99:1）。選到今天時保留圓標與選取標記。
- 品牌點綴色僅應用於：行事曆「今天」、現有學習與課程進度條（`#58918F`）、少量高訊號數據（到期題數與總進度百分比 `#356B6D`）、作答選取之小型 radio／代號徽章／細邊框，以及既有焦點續接按鈕；一般導覽、膠囊、主／次按鈕與卡片維持中性灰與黑白。
- 作答與語意狀態嚴格分離：已選取答案為中性灰底 `#EEF2F5` 搭 `#58918F` 細邊框；題號表已作答為低調中性 `#E8EDF0`、當前題號為 `#DCE3E7` 搭 2px `#151B20` 外框、未作答為 `#FBFCFD`；△ 不確定標記為柔和琥珀色（`#9A6518`／`#F8EBD1`／`#77501A`）；答對／完成為低彩度綠（`#276D4A`／`#E3F0E8`）；答錯／失敗為低彩度紅（`#A33129`／`#FBE7E2`）；一般提示為低彩度藍灰（`#42505E`／`#E2E8EE`）。保留科目識別色。

## 深色主題（V1.7-B Mist Edition）

- 以冷石墨灰階為主體：Canvas `#1C1E21`、Surface `#292C30`、Secondary `#35393E`、Selected `#40454C`、裝飾細框 `#3A3F45`（互動邊界 `#78808A`／強邊界 `#8A939E`）；正文 `#F0F2F4`、次要 `#A7ADB5`、第三層 `#929AA4`；一般主按鈕改採中性灰白 `#E0E4E8` 搭 `#252B31` 文字（11.19:1），移除舊版亮黃主鈕。
- Mist Teal 點綴（`#80AAA7` 與低彩度深灰青 `#233234`）與淺色一致，限用於行事曆「今天」、進度條、高訊號數據、已選取答案細框／radio／代號及既有焦點續接按鈕；V1.4.3 深色玻璃底板維持 `.82`／`.93` 透明度與 `blur(4px) saturate(1.12)`（`rgba(41,44,48,.82)`／`.93`）。
- 深色語意狀態分離：已選取答案 `#35393E`＋`#80AAA7` 細框；題號表已作答 `#35393E`、當前題號 `#40454C`＋`#D0D6DC` 外框；正確／已掌握 `#293C32`＋`#A4CDB1`；錯誤 `#452F30`＋`#E5AAA7`；△ 不確定 `#40382B`＋`#DFC08B`；一般提示 `#303B48`＋`#A9BED5`。保留科目識別色與滑動膠囊物理動畫。
- 拉丁正文首選本機 Geist，繁中保留原系統字體。Pixelify Sans 限今日備考到期題數的數字。日期、時間及題號沿用正文字體。
- 答案和 △ 保留輪廓與標記。完成、正誤、警告及科目分類各自保留語意。深色沿用正式版炭灰、銀灰和暖黃，鍵盤焦點沿用 --ui-focus。

## 共用元件與互動

- 主要模組卡片圓角為 28px，多行詳情卡片為 24–28px，同組卡片間距以 14–16px 為參考。單行功能入口、簡短任務、單行課程和操作按鈕維持完整 Capsule 圓柱長條，兩端保持半圓。
- 沿用 `.btn`、`.study-field`、`.study-actions` 和共用 `dialog`。主要動作用實底按鈕，次要操作沿用中性底。驗證與保存由原表單處理。
- 手機頁尾保留浮動導覽的安全區。長彈窗以一處為主要捲動區，重要操作保留可見，鍵盤焦點應可捲到操作列上方。
- 試卷以原題號定位。短題組直接呈現，長題組可以展開完整原文。檢討先看答案差異，詳解維持獨立欄位。
- 科目與章節使用原生下拉選單。日期與時間依現有平台元件處理，包含裝置原生欄位及既有的時分滾輪。

### 全站 Frosted Glass Modal 標準

實作基準為 `main` 的 V1.4.3 commit `d540f9536ef1a72056a55ed99a507c860422f64d`。手機、iPad 與電腦的實機驗收由使用者確認。以下 selector、Token 與數值記錄該提交中 `index.html` 的實作，作為新增或修改彈窗的預設基準。

- 新增或修改彈窗時，優先沿用原生共用 `<dialog>`、`showAppDialog(dialog, dismiss)`、`bindWideDialog(dialog, dismiss)` 與 `dialog[data-app-dialog]` 的既有開關、堆疊、動畫及關閉流程。保留背景操作與捲動鎖定、關閉後焦點返回，以及表單原有驗證和儲存流程。
- 保留四層結構：原頁面、模糊遮罩、半透明彈窗底板、清晰的內容與操作元件。遮罩在卡片內外柔化背景並適度降亮度，底板讓下方頁面的真實色彩隱約透出。背景模糊與半透明底板不可互相取代，底板透明度由背景色控制，開啟狀態的文字與控制項維持完整不透明。堆疊時由最上層遮罩提供一次模糊。
- 保留已驗收的文字清晰度、圓角、細邊、高光、浮起陰影、動畫、深色模式及無障礙備援。未經使用者同意，不得重調已驗收的玻璃材質參數或另設不同材質。特殊功能需要不同材質時，須先取得使用者同意。

| 層級／用途 | 目前實作 selector／Token | V1.4.3 基準 |
| --- | --- | --- |
| 玻璃底板 | `dialog[data-calendar-glass][data-app-dialog]` 定義 `--calendar-dialog-fill`。實際套用的 selector 為 `:is(#wide-day,#phone-course-dialog,#day-edit-dialog,#lesson-time-dialog,#reschedule-dialog)[data-calendar-glass][data-app-dialog]`。 | 淺色 `rgba(251,252,253,.70)`，深色 `rgba(43,45,49,.82)`。支援判斷接受標準或 WebKit 前綴的背景模糊。 |
| 背景遮罩 | `dialog[data-calendar-glass][data-app-dialog]::backdrop`、`--calendar-scrim`。 | `backdrop-filter` 與 `-webkit-backdrop-filter` 都使用 `blur(4px) saturate(1.12)`。淺色遮罩 `rgba(37,49,62,.13)`，深色 `rgba(8,12,18,.28)`。 |
| 圓角、邊與陰影 | 玻璃底板 selector、`--border-lt`、`--calendar-dialog-highlight`。 | 28px 圓角，細邊使用 `--border-lt`。陰影為 `inset 0 1px 0 var(--calendar-dialog-highlight), 0 12px 36px rgba(21,27,32,.14)`。高光淺色 `rgba(255,255,255,.38)`，深色 `rgba(255,255,255,.10)`。 |
| 表單輔助層 | `#phone-course-dialog[data-calendar-glass] :is(#day-schedule-form,#new-course-form)`。 | `color-mix(in srgb,var(--card-2) 16%,transparent)`，以透明為備援。表單群組沒有可見外框及陰影，保留欄位與主要按鈕的既有辨識度。 |
| 共用動畫 | `dialog[data-app-dialog]:not(.wide-legacy)`、`[open]` 與對應的 `::backdrop`，沿用 `--motion-dialog-in`、`--motion-dialog-out`、`--motion-ease`、`--motion-spring`。 | 共用預設進場 200ms、退場 145ms。進場淡入並從下移 10px、縮放 `.978` 回到原位。保留減少動態效果的既有規則。 |
| 實底備援 | `--calendar-dialog-fill` 的 `--elevated` 預設，以及 reduced-transparency、提高對比與 forced-colors 規則。 | 減少透明度、提高對比與缺少模糊支援時採 `--elevated` 實底。強制色彩使用 `Canvas`／`CanvasText`，移除玻璃模糊與陰影。 |

`data-calendar-glass` 目前由 `showAppDialog` 在行事曆情境對上述既有視窗設定。新視窗應沿用同一套已驗收的材質宣告及 Token。新增 selector 時，確認底板與遮罩規則均有套用。已驗收的 V1.3 今日視窗保留獨立的 `#today-detail-dialog` 與 `#today-detail-dialog::backdrop`。其 `--today-modal-fill` 淺色為 `rgba(251,252,253,.88)`、深色為 `rgba(43,45,49,.93)`，`--today-modal-filter` 為 `blur(4px) saturate(1.12)`，`--today-modal-scrim` 沿用上述深淺遮罩色。今日視窗沿用 `--today-radius` 與 250ms／220ms 的進退場設定。

### 滑動膠囊強制驗收與玻璃材質標準（V1.7-B.1）

- 完整保留原有點擊後浮起或彈起、按住拖曳、跟隨手指或滑鼠、放開後滑動與彈簧落位，以及原有動畫速度、物理參數和事件處理。
- 驗收涵蓋觸控、滑鼠、鍵盤及系統減少動態效果（`prefers-reduced-motion`）。樣式調整或元件重構都須完整沿用既有互動實作。
- **最底層真實霧面玻璃（`::after` 單層繪製）**：主導覽（`.wide-tabs`、`.bottom-nav`）與次級共用滑動膠囊（`#panel-cal .view-toggle`、`.account-theme`、`.study-mode-options`）皆於 `::after` 繪製單一純半透明中性底板與真實背景模糊（主導覽淺色 `rgba(251,252,253,.66)`＋`blur(12px) saturate(1.18)`、深色 `rgba(41,44,48,.74)`＋`blur(12px) saturate(1.15)`；次級膠囊 `blur(10px) saturate(1.15)`），不使用固定對角線漸層模擬透色，並保留 `prefers-reduced-transparency`／高對比／強制色彩實底備援。
- **無重複外圈與內外層對齊**：支援背景模糊時外層容器設為 `border: 0; box-shadow: none`，避免外層 border-box 陰影與 `::after` padding-box 細框產生雙層外圈；靜止狀態內圈與外層上下間距一致（`vDiff ≤ 1px`：桌面／iPad 3px、手機底部導覽 5px），首末端點留白對稱（≤ 1px 誤差）。

### PWA 低干擾霧面安裝提示（V1.7-C.1）

- `#install-banner` 採 Frosted Modular 霧面玻璃卡片（`24px` 圓角、淺色 `rgba(251,252,253,.84)`＋`blur(12px) saturate(1.18)`、深色 `rgba(41,44,48,.86)`＋`blur(12px) saturate(1.15)`、實底無障礙備援）與中性 Capsule 按鈕。
- 手機浮動於 `.bottom-nav` 上方（保留 `env(safe-area-inset-bottom)` 安全區，不遮擋導覽與作答列），iPad／桌面浮動於右下角；已安裝或 `standalone` 模式不顯示，不支援 `beforeinstallprompt` 時隱藏無效安裝按鈕，iOS／iPadOS Safari 顯示簡潔加入主畫面指引，並保留 `pwa-install-dismissed` 關閉記憶。

## 今日首頁與詳情

- 首頁由「今日課程」、「今日備考」、「任務清單」和「本週回顧」四個摘要模組組成。各模組只顯示標題、重要數字、必要狀態及詳情入口，點入後才顯示詳細資訊與既有操作。
- 有待上課程時優先呈現課程摘要。沒有待上課程時，將主焦點交給可開始或續接的備考，其餘依待處理狀態調整。保留無課、無任務及全部完成等情境，詳情保留已完成摺疊列與「前往學習室」空狀態入口。
- 提醒事項及待補課堂以單行膠囊進入。待補課堂入口依既有資料狀態顯示。本週回顧保留簡潔的行事曆摘要，沿用同一套行事曆資料來源與功能，並連至既有週檢視。
- 手機以 2 × 2 排列四個摘要，詳情沿用下一層的操作方式，保留底部導覽。可用寬度達 768px 時，四個摘要及提醒事項在置中浮動玻璃視窗開啟詳情。iPad 窄分割視窗沿用窄版詳情。寬桌面保留四欄摘要，開啟詳情時首頁和導覽留在背景。

### 今日浮動玻璃視窗

- 材質分層遵循全站 Frosted Glass Modal 標準，保留今日頁已驗收的既有設定。
- 共用既有詳情內容和 `dialog` 管理。以低強度遮罩和一層輕量背景模糊保留首頁層次，鎖定背景操作與捲動。關閉後保留首頁捲動位置和操作狀態，將鍵盤焦點還給原入口。
- 視窗採冷白半透明表面、細微高光邊框和柔和浮起陰影，圓角維持 24–28px。iPad 寬版以 480–640px、桌面以 520–720px 為參考，依內容調整寬度。高度隨內容，最大約 85% 可用視窗高度。留出安全區，長內容在視窗內單一區域捲動，標題與右上角關閉鈕留在可見位置。
- 開啟沿用共用淡入、輕微縮放和上浮，約 220–300ms，關閉沿用反向淡出。視窗支援右上角 X、背景點擊和 Esc，遵循系統減少動態效果。多層時只操作最上層，子視窗關閉後回到原詳情，遮罩與關閉鈕以最上層為準。含未儲存輸入的流程保留表單及其確認機制，透過明確的關閉或取消操作離開。

### 淺色今日材質

- 摘要卡採簡潔柔和的表面。一般摘要沿用 88% 冷白，主焦點摘要沿用 `--today-primary-fill` 的 `rgba(251,252,253,.80)`。詳情表面以更明顯的冷白冰霧玻璃、高光細邊與適量陰影建立層次，沿用 1px `#DCE3E7` 細邊及內側高光。冰霧銀灰背景維持平底。
- --today-primary-shadow 依序使用 inset 0 1px 0 rgba(255,255,255,.86)、接觸陰影 0 2px 4px rgba(21,27,32,.055)、環境陰影 0 8px 22px rgba(21,27,32,.035)。
- 減少透明度、提高對比或強制色彩時採用 `--surface` 實底及 `--field-border` 細邊，尊重系統強制色彩。瀏覽器缺少背景模糊支援時採實底。深色沿用原主題色與文字對比。

## 行事曆 · Frosted Modular V1.4

- 寬版以單一冷白七欄月格為主，以柔和週線分隔。年月標題保留月份跳轉，月／週切換沿用冷灰滑動膠囊。課程以完整膠囊呈現，保留科目名稱、識別色和必要時間。寬度足夠時，日期詳情在選取後才使用同頁次欄。其餘尺寸沿用既有日期詳情入口。
- 手機月格優先呈現日期、今日、課堂數與必要的考試／複習標記。選取日期後可查看完整課名、課堂編號、時間、狀態及操作，底部導覽維持行事曆選取。各尺寸週檢視沿用既有時間軸並保留課程名稱及時間。
- 淺色「今天」按鈕及今日日期圓標採淡青檸點綴。日期選取底使用冷灰，科目色及課程完成狀態各有獨立語意。五週與六週月份保留原有日期順序及留空規則。
- 一般選取優先使用填色、材質或簡短標記，避免填色、描邊和陰影重複強調。日期與月／週膠囊加短底線以辨識選取，鍵盤焦點保留獨立可見的輪廓。深色採既有主題色，按壓與日期／時間編輯保留操作回饋。
- 日期詳情、安排與新增課程、編輯、改期及時間選擇沿用共用對話框。遮罩在卡片內外統一模糊背景並適度降亮度。冷白半透明底板讓已模糊的頁面色彩隱約透出，保留細微高光及柔和陰影。表單群組只提供淡底輔助，欄位保留可讀文字與邊界。多層視窗由最上層遮罩提供一次模糊。減少透明度、提高對比、強制色彩或缺少模糊支援時使用實底。深色使用獨立炭灰半透明材質。
- 月視圖與週視圖共用標題字級、字重、行高、字距與等寬數字，並沿用同一組標題列、進度列與滑動提示留白。切換視圖時，標題與工具列在可用寬度內維持穩定位置，完整呈現跨年週期。
- 行事曆標題列的左右內距沿用 `--ui-inset`，在寬桌面達 28px，與本週進度列使用相同對齊線。可用視窗達 768px 時，標題按鈕上下各保留舊版的 12px 視覺內距，標題列使用 `calc(var(--sp-3) - var(--cal-seg-pad))`（9px）容納較高的月／週膠囊。窄版標題列維持 `--sp-2`（8px）。月與週共用這組內距。
- 月／週滑動手勢、鍵盤操作、日期選取、科目篩選、待排與補課、課程日期／時間編輯與移動、重複排課以及表單儲存皆沿用既有流程。舊版課程拖曳已於 V1.8 Final 移除，跨裝置統一透過課程日期／時間編輯與點選排課完成。

## 我的課程 · Frosted Modular V1.5

- 總覽使用依可用寬度適配的矩形卡片。寬版優先兩欄，手機採緊湊單欄。保留科目名稱、識別色、完成堂數／總堂數、細長進度條、尚未完成堂數、未排堂數或已排滿，以及詳情入口。長科名可換行，進度及狀態使用固定分區，使未排堂數降至零時仍維持排列。
- 完成進度沿用既有完成／總堂數。尚未完成為總堂數扣除已完成，未排沿用既有排課計算。排滿仍可有未完成課堂。全部完成時保留完成堂數與「全部完成」狀態。
- 總覽、詳情、管理三層共用同一份課程資料。詳情呈現堂號、已排堂數、考試與備忘錄。管理入口保留原有驗證與操作，重複排課預設收合。手機詳情保留課程導覽選取，返回還原捲動及焦點。
- 課程總覽與詳情以完整 Capsule 入口開啟既有備忘錄。從行事曆等既有入口開啟時仍使用同一份資料。浮動視窗沿用 V1.4.3 全站 Frosted Glass Modal 標準，My Courses 以 `data-course-glass` 共用同套材質規則及 Token。

### V1.5.1 課程卡片與備忘錄入口

- 整張主要課程卡片可操作。科目色點與名稱在左側，右上角以低調冷灰箭頭提示詳情。箭頭屬於同一按鈕，卡片的無障礙名稱保留完整科目名稱，鍵盤焦點維持清楚可見。
- 完成／總堂數以等寬數字作為視覺重心，搭配較小的「堂完成」。細長進度條沿用既有配色。下方固定資訊分區左側顯示尚未完成堂數，右側顯示未排或已排滿。全部完成時顯示「全部完成」。狀態文字改變時維持卡片排列。
- 總覽備忘錄使用比頁面略亮的冷白或淺冷灰 Capsule，保留科目色點與右側冷灰箭頭。深色模式沿用現有語意色。依可用寬度排列，寬版最多四欄、手機優先兩欄。窄視窗或文字放大時可收為一欄。入口至少 44px 高，長名稱在膠囊內單行省略，完整名稱保留於無障礙名稱及開啟後的標題。

## 學習室首頁 · Frosted Focus V1.6.1

- 首頁依序呈現「接續學習」、「開始學習」、「複習與加強」。接續區只顯示一個可執行的操作，依既有備考續接、整卷草稿、檢討位置與其他進行中練習順序取可用項目。科目、卷名、年度學校及題號只顯示現有資料。沒有續接時以短文字指向下方既有入口。
- 考古題與知識庫使用 28px 圓角冷白卡片，圖示、名稱及簡短說明在同一按鈕內，右上角沿用 V1.5.1 的冷灰箭頭與可見鍵盤焦點。試卷及科目清單、管理功能保留於下一層。
- 錯題本、待加強和到期複習以淺層 Capsule 進入既有流程。錯題本與待加強先選科目，到期複習連到今日備考。數量只在既有資料實際可用時呈現。淺色接續主按鈕可用淡青檸，作答狀態沿用各自的語意色。
- 主內容置中，主要卡片優先雙欄，極窄視窗可自然收為單欄。手機複習入口為單欄且保留底部導覽安全區，寬版 Capsule 可自然換列。首頁與次層沿用深色主題及 V1.4.3 全站玻璃彈窗標準。

### V1.6.1.1 學習室導覽

- 主要功能由整張卡片開啟，次要功能由淺層 Capsule 開啟。考古題與知識庫共用一個置中科目選擇視窗，保留背景首頁、真實數量、科目識別色、右上箭頭及新增入口。可用空間不足時，科目卡自然減少欄數，內容保留單一捲動區。
- 短時間選擇及適合獨立呈現的條件設定沿用 V1.4.3 全站玻璃彈窗標準。試卷列表、閱讀、作答和錯題使用完整頁面。分段膠囊用於同一內容的視圖或狀態切換，首頁和子頁各自保留必要入口。
- 單科考古題以標題、混合刷題與錯題本 Capsule、歷屆試卷為順序。歷屆使用 Capsule 搜尋欄與既有新增入口。混合刷題沿用包含題目來源、練習設定和題目管理的完整頁面。

### V1.6.2-A 歷屆試卷列表

- 歷屆試卷卡片沿用「我的課程」模組化卡片設計：28px 圓角（深淺色一致）、學校或試卷名稱為主標題、右上角低調冷灰箭頭、整張主區域可點擊進入試卷詳情。
- 寬版與 iPad 採雙欄網格、手機採單欄。次要資訊顯示真實題數與作答狀態（區分尚未匯入題目、尚未作答、作答中、已交卷），僅在有題目且可取得真實作答進度時顯示細長進度條（0 題試卷不顯示進度條；已交卷依實際已作答題數計算，不等同 100%）。
- 既有繼續作答與錯題練習續接按鈕作為卡片內獨立按鈕列置於下方，避免巢狀互動元素。單科「＋ 新增試卷」置於「歷屆試卷」標題右側，搜尋欄維持獨立 Capsule。

### V1.6.2-B 試卷詳情與管理介面

- 試卷詳情分為四個資訊層級：試卷基本資訊（標題、返回、同步狀態、科目／來源／計分摘要）、主要學習卡片、學習紀錄與錯題練習、試卷內容與管理。
- 主要學習卡片沿用 28px 圓角與 V1.6.2-A 的 `paperEntryState` 狀態及 `.wide-course-progress` 進度條，依尚未匯入題目、尚未作答、作答中與已交卷呈現對應主要操作，保留草稿重新作答確認保護。
- 學習紀錄與錯題練習將錯題重練／考古題練習續接整理為低調 Capsule（圖示、名稱、題數、右側箭頭），搭配既有模擬考與整卷／重練紀錄清單。
- 低頻率管理操作（編輯試卷、整卷匯入、新增單題、批次補官方答案、刪除試卷）集中於「試卷管理」入口，開啟共用 `#paper-manage-dialog`（直接沿用 V1.4.3 Frosted Glass Modal 與 `showAppDialog` 堆疊／焦點返回規則）。

### V1.6.2-C 共用科目選擇彈窗

- 考古題科目卡顯示實際試卷數量，獨立或舊考科另保留身分提示。知識庫沿用題數及空狀態。名稱自然換行，數字與數量單位成組，色點及箭頭保有獨立空間。
- 考古題透過既有 `library:` 參照與知識庫共用對應科目色。獨立及舊考科維持原本色彩配置與資料身分。
- 極窄視窗一欄、一般手機兩欄、寬版三欄。大量科目留在彈窗唯一的捲動區，關閉維持在標題列。全部歷屆試卷與跨科混合刷題使用箭頭 Capsule，新增操作使用次要加號 Capsule，空間不足時可換列。沿用 V1.4.3 玻璃與對話框機制。

### V1.6.3-A 作答與長題組閱讀

- 共用作答頁的底部操作與題目內容依序排列，操作列的實際高度由版面承接。手機卷尾沿用既有導覽高度及安全區。最後一個選項可捲至操作列上方。
- 窄版題組使用原有折疊入口，展開後隨題幹及選項共用主捲動區。讀到題目後在同題組換題時，將焦點及視野帶到新題幹。寬版保留原有雙欄與題組閱讀區。
- 選項維持原生輸入、長文字換行及可見焦點。窄版增加選項觸控高度與間距，保留作答、當前題及 △ 的原有狀態色。

### V1.6.3-B 逐題檢討與連續換題

- 逐題檢討明細底部加入正常流「上一題／下一題」連續換題列（`.paper-review-nav`），不固定覆蓋長解析與長題組，並保留頂部「返回」清單入口。
- 連續換題嚴格遵守目前檢討篩選範圍（全部／答錯／不確定／未作答等），於首題與末題停用對應方向按鈕，並同步更新檢討位置記憶、寬版側欄高亮與視野焦點。
- 本輪沿用既有色票與語意狀態色；原 V1.6.3-C 色彩精修延後整合至 V1.7 全站色彩設計階段。

### V1.6.3-C 科目選擇卡片字級與對齊

- 考古題與知識庫共用 `#study-subject-dialog` 內的科目卡片（`.study-picker-card`）統一字級與對齊：科目名稱採 `--ui-card-title` 粗體為主標題，次資訊（試卷數、題數、獨立／舊考科身分）採 `--ui-caption` 次要色。
- 左側科目圓點與右側箭頭透過 `.study-picker-head-row` 與主標題第一行垂直置中對齊，多行長科目名換行時不偏移；次資訊對齊主標題起始位置，數量單位不拆行。

### V1.6.4-A 知識庫介面

- 科目知識庫首頁（`subjectPage()`）採學習優先層級：學習總覽卡片（28px 圓角）顯示真實總題數、已練習比例進度條（0 題時不顯示）與待加強題數，並以「開始練習」或「繼續練習」為主要操作。
- 「知識庫清單」、「待加強」與「知識庫管理」改為低調 Capsule 入口並附真實數量與右箭頭；新增單題、AI 快速匯入與管理章節集中至共用 V1.4.3 Frosted Glass Modal（`#knowledge-manage-dialog`）。
- 一般知識庫清單（`library(false)`）保留原生章節選單（Capsule 化與 `rememberedChapter()` 記憶）與搜尋欄，題目列以題幹為主標題、章節與狀態標籤為次資訊，並保護 `library(true)` 待加強頁既有行為。

### V1.6.4-B 錯題本與待加強介面

- 學習室「錯題本 · 選擇考科」與「待加強 · 選擇科目」（`subjectCards()`）統一升級為 V1.6.3-C 模組化科目卡片（28px 圓角、第一行圓點與箭頭對齊、複用 `library:` 科目色），並顯示實際待重練／待加強題數。
- 單科錯題本（`wrongBookPage()`）與單科待加強（`library(true)`）採用雙層 Frosted Modular 卡片：總覽卡顯示目前篩選條件下的真實題數、Capsule 原生篩選選單（學校／年度或章節）與主要開始／繼續練習操作（0 題時不顯示無效按鈕，不新增虛構進度條）；清單卡以題幹為主資訊、來源／題號／章節／狀態為次資訊，非可點擊列不顯示右箭頭。

### V1.6.4-C 到期複習介面

- 保留學習室首頁「到期複習」與今日備考（`#study-due-list`）的既有直接入口與科目分組（0 題時不顯示虛構進度或誤稱為全部精熟）。
- 互動練習／到期複習作答與即時解析（`play()`、`.study-session-card`、`.study-reference`）統一 28px 圓角與清晰垂直節奏：題號／科目進度、題幹、作答區、即時答案對照（`你的答案` vs `參考答案`）、獨立解析區塊與正常流底部評估／換題列（`.study-session-actions`），確保長解析不遮擋底部操作。
- 練習結果頁（`results()`）沿用 28px `.study-session-card` 圓角與既有完成／重練／返回流程。

### V1.6.5-B 返回流程與彈窗整合修正

- 整卷／模擬考中途離開（`paper-exam-exit`）與繼續檢討結果頁（`renderPaperResults()`）透過純記憶體來源追蹤（`examExitSource`、`reviewExitSource`，不寫入同步資料）依實際進入入口返回學習室首頁、今日備考、年度試卷列表（保留搜尋與捲動）或試卷詳情；正常交卷、逾時交卷與逐題檢討清單往返維持原有流程，重整後無來源採安全預設回試卷詳情。
- 試卷管理彈窗（`#paper-manage-dialog`）內的「批次補官方答案」與「刪除試卷」移除舊版 `#paper-actions-menu` 殘留依賴，刪除確認前先關閉管理彈窗避免手機 Top Layer 遮擋，取消與關閉子彈窗（含 `#study-batch`、`#paper-answer-key`）後均將鍵盤焦點還原至對應管理入口按鈕。
- 今日備考進入互動練習中途顯示「返回今日」（`today-back`）；知識庫「管理章節」與新增／編輯表單依實際來源返回科目首頁或知識庫清單；首頁錯題本／待加強次層透過分頁層級 `sessionStorage` 保留重整後返回上下文。

### V1.7-B.2 / V1.7-B.2.1 手機底部導覽懸浮層級與真實透色

- 手機 `.bottom-nav` 限定規則：底座使用更沉靜的半透明霧面玻璃（淺色 `rgba(232,237,242,.72)`、深色 `rgba(28,30,33,.76)`），靜止態 active pill（`.bottom-nav[data-touch-nav-pill]:not([data-touch-nav-pill-raised])`）移除硬 `outline` 並以 `--nav-pill-shadow-layer` 提供頂部高光、0.5px 細邊界與柔和懸浮陰影（淺色 `#FBFCFD` 90%、深色 `#40454C` 88%），不影響 iPad／桌面 `.wide-tabs` 與拖曳物理動畫。
- 手機全四個主分頁（`#panel-cal`、`#panel-r`、`#panel-l`、`.mob-active` 與 `#study-room:not([hidden])`）均由 `.app-shell` 移除底部外距（`padding-block-end: 0`）並將捲動末端安全距（`padding-block-end: calc(var(--sp-6) + var(--bot-h))`、`scroll-padding-block-end: var(--bot-h)`）內收至捲動容器內部，確保頁面卡片與文字皆可自 `.bottom-nav` 玻璃後方經過並透過 `backdrop-filter` 真實透色，同時捲動至底時最後一項內容完整清出於導覽列上方。

### V1.7-D / V1.7-D.1 Cadenza 品牌識別與 Header 品牌區（V1.7.1 — Cadenza Brand Edition）

- 對外品牌名稱正式由 StudyOS 升級為 **Cadenza**（理念：`Learn at your own rhythm.`，完整規範見 `BRAND.md`）；歷史版本名稱與既有內部資料識別碼（`localStorage`、IndexedDB、`syncJournal`、Firebase、Manifest App Identity）全數保留相容。
- 正式 Logo 採用無外框 **Dot C**（7 枚 42° 等角幾何圓點構成開放式抽象 C，6 枚中性冷灰 `var(--text)`＋右上單一 Mist Teal 領拍節點 `var(--brand-accent)`，禁止 Loading 類動態），取代 V1.7-D 初版 S Monogram。
- 品牌字標（`.brand-lockup`）沿用 `var(--sans)`、`620` Semibold、字距 `-0.022em`；桌面／iPad 採 `26px` Logo＋`16.5px` 字級（間距 `8px`）、手機 `24px`＋`15.5px`（左內距 `14px`）、320px 極窄手機保留 `22px` Logo 不隱藏。
- 由同一 Dot C 向量母檔統一全平台圖示：`favicon.svg`（支援 `prefers-color-scheme: dark`）、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`（80% 圓形安全區）、`apple-touch-icon.png`（`180×180` 冷石墨 `#1C1E21` 滿版實底），`sw.js` 快取升級至 `course-tracker-v19`。

### V1.8-A.1 Status Toaster（全站操作通知）

- 原地升級既有 `#toast-container` 與 `toast()`（支援結構化選項並向下相容原簽名，無第二套平行通知系統），採 Cadenza Frosted Modular 中性霧面卡片（圓角 `22px`、淺色 `rgba(251,252,253,.90)`、深色 `rgba(41,44,48,.92)`、僅 24×24 狀態圓標使用語意色：`--success`／`--warn-c`／`--danger-c`／`--brand-accent-text`）。
- 手機浮動於 Header 下方、iPad／桌面浮動於右下角（PWA 安裝橫幅開啟時自動上移避讓）；支援四種狀態、預設 `4500ms`、最多同時 3 則且保護持續性錯誤不被淘汰、重複合併 `×N`、獨立 Hover／鍵盤焦點暫停（純 `setTimeout` 無 per-frame RAF）、手動關閉、`role="status"/"alert"`、`prefers-reduced-motion` 與 `prefers-reduced-transparency` 備援。

### V1.8-A.2 Usage Meters（課程進度呈現與微互動）

- 導入於「我的課程」卡片與「課程詳情」總覽，共用 `courseMeterStats()`／`courseProgressMarkup()`：採 `7px` 低調 10% 刻度式進度條（Mist Teal `var(--brand-accent)` 填充、`100%` 轉為成功色 `var(--success)`、`480ms` 寬度過渡）與 `tabular-nums` 等寬數字，明確區分已完成、已排待上、未排與全部完成，總數為 `0` 時顯示 `0 尚無課堂`（無 `NaN`）。
- 卡片外層改為 `<article>` 分離標題導覽按鈕（`.course-card-open`）與獨立進度切換鈕（`.usage-meter-toggle`），避免巢狀 `<button>` 與誤觸詳情；點按可依 `course.id` 於純記憶體切換「已完成／總數」與「剩餘數量」（`240ms` 切換微動效、支援鍵盤／觸控／`prefers-reduced-motion`，不更動任何學習資料）。

### V1.8-A.3 二次審查精修（Status Toaster 避讓與 Usage Meters 語意統一）

- **Status Toaster**：手機（`<= 767px`）改為底部導覽列上方單則展開（`bottom: calc(var(--bot-h) + 8px)`，PWA 提示顯示時上移、Top Layer dialog 內貼底、軟鍵盤開啟時切回 Header 下方），不遮擋行事曆標題與週進度；桌面／iPad 維持右下角最多 3 則並統一 `344px` 寬度、淺色陰影收斂約 20%。
- **儲存與錯誤保護**：移除 `_localSaveFailedAt` 時間式補救，改由 `saveState()` 回傳 `boolean` 供呼叫點決定是否發送成功通知；重要錯誤超過可見上限時收入 `hiddenErrors` 並於最新錯誤卡提供「`另有 N 則重要錯誤`」可展開清單。
- **Usage Meters**：已完成與未完成模式右側皆統一顯示「`完成 X%`」並附帶低干擾雙向切換小圖示（`.usage-meter-switch-ic`），與進度條語意完全一致。

### V1.8-A.4 深色搜尋按鈕對齊與釋出檢查

- 為深色模式 `#global-search-open` 補齊 `background-color: var(--sunken)`、`border: 1px solid var(--border-lt)` 與 `:hover` `var(--sunken-h)`，使搜尋按鈕與相鄰 `#account-toggle` 視覺重量完全一致，不改動原尺寸、Logo 或全站色票。

### V1.8-B.2 Goal Rings（本週回顧進度環）

- 整合於「今日 → 本週回顧」（`#today-weekly-content`），採原生 SVG 48 刻度同心圓環（Mist Teal `var(--brand-accent)`＋中性冷灰，無光暈／漸層）與可點選右側圖例，手機採 `108px` 緊湊橫向布局、iPad／桌面採 `144px`。
- 動態顯示有效圓環（外環「課程完成」、中環「整卷檢討（本機紀錄）」、內環「排定複習」僅分母 > 0 時顯示）；分母皆為 0 時呈現單一淡灰占位環並保留底部純計數列（`>= 360px` 三欄單列、`320px` 兩欄，本週練習採題次／不重複題數主次兩行）與原有操作入口；點選切換以線條粗細與明暗（非選定環 `opacity: 0.58`）區分選定環，圖例維持 `44px` 觸控高度並支援鍵盤、觸控與 `prefers-reduced-motion`。

### V1.8-B.4 統一跨裝置週期規範（Unified Week Convention）

- 全裝置（手機、iPad、桌面）統一採用**星期一至星期日**（`startDay = 1`、`weekOffset = 1`），移除 `weekStartOf()`、`monthMarkup()` 與 `weekMarkup()` 對 `isMobile()` 視口寬度的週起始日分支。
- 行事曆月視圖（星期標題 `一 二 三 四 五 六 日`、首日補位）、週視圖（`一`–`日` 欄序與事件定位）、`calendarWeekSummary()`、今日本週回顧、Goal Rings、本週練習／任務／排定複習／待檢討與「開啟本週行事曆」皆共用同一週期規範，跨 767px／768px 視口門檻切換時不改變週起始日。
- `WDAYS`（`0 = 日 .. 6 = 六`）、快速輸入星期解析與重複排課既有星期索引及已存課程日期維持不變，不新增偏好設定、資料欄位或同步機制。

### V1.8-C.1.1 今日任務清單精修（Grouped List）

- **統一左側基準**：移除 `--task-text-inset` 縮排，使標題、`#today-task-tabs` 滑動膠囊、完成進度區與群組清單左側完全齊平（`0px`），右側 `#today-task-add` 與膠囊垂直置中，完整保留滑動膠囊玻璃材質與物理動畫。
- **單一群組卡片與三點選單**：每日作業與待辦清單均採單一圓角群組卡片（`.today-task-group`，圓角 `20px`、`1px` 低對比分隔線），完成項目原地淡化並呈既有成功勾選狀態（不強制重排）；原紅色行內刪除改收納至 `44×44` 三點選單（`.today-task-more`／`.today-task-menu`：`編輯`、`刪除`），定位自動適配彈窗 containing block 與視口邊界翻轉，保留既有刪除確認流程。
- **今日完成進度**：每日作業顯示 `今日完成 X / Y 項`、`Z%` 與 `6px` Usage Meters 刻度進度條（100% 轉成功色）；待辦清單因無固定當日總數分母，維持純計數不繪製虛假進度條。

### V1.8-C.2 Command Palette（命令面板與全站搜尋）

- **原地升級單一搜尋系統**：沿用 `#global-search-open`、`#global-search-dialog`、`#global-search-query` 與 `globalSearch`，整合單列 `.cmd-bar` 搜尋欄（保留無障礙 `.sr-only` 標題與狀態），桌面／iPad 置中（`min(36rem, calc(100vw - 32px))`）並顯示依平台自動切換之 `⌘K`／`Ctrl+K` 提示列，手機頂部對齊並以「取消」取代 `Esc` 避讓軟鍵盤；沿用 V1.4.3 霧面玻璃材質與淺色 Mist Teal subtle／深色冷灰＋`2px` 細條選取態。
- **範圍、排序與鍵盤**：整合 10 項安全快捷操作（空搜尋立即呈現，支援中英文別名）及課程（含未排課）、課堂、知識庫、考古題搜尋；每類預設 8 筆＋命中總數＋「顯示更多」逐批展開（每次 `+20` 筆，V1.8-C.3）；採 `combobox`／`listbox`／`option`／`aria-activedescendant` 保持輸入框聚焦，`60ms` 節流搭配 `Enter` 同步 flush 防過期結果，保留 IME composition 防護、限時模擬考封鎖與既有「返回搜尋」流程。

### V1.8-D.2 Import Queue（方案 A：單一匯入流程升級與狀態卡）

- **原地升級 `#study-batch` 與 V1.4.3 霧面玻璃**：將 `#study-batch` 與 `#paper-answer-key` 接入 `data-course-glass` 霧面玻璃材質（`28px` 圓角、單一主捲動區 `#study-batch-body` 與固定底部操作列 `#study-batch-footer`）；考古題整卷匯入與知識庫 AI 快速匯入共用單一 `.json` 選檔（支援自動去除 UTF-8 BOM、Markdown 圍欄、`5 MB` 題庫檔案上限、多檔與非 JSON 明確拒絕）；桌面／iPad 提供局部拖放區（`#study-batch-dropzone`），手機收斂為 `44px` Capsule 選檔鈕。
- **真實匯入狀態卡與大量資料效能**：預覽頂部整合 `#study-batch-status-card` 顯示檔名／來源、目標試卷或科目章節、真實語意狀態徽章（`驗證通過`／`部分需修正`／`需先修正`／`尚無可匯入題目`／`寫入失敗`）、真實題數與分類重疊說明（不阻擋待補正解或需核對題目匯入，不使用模擬進度百分比）；知識庫與考古題統一採 `.batch-row-shell`＋延遲建立編輯欄位的 `<details>` 收合列（預設僅展開前 5 筆需修正項目）與 `80ms` 節流搭配確認前同步 flush。
- **草稿與寫入安全**：預覽或已有輸入草稿時點擊遮罩不關閉，按 `X`／`Escape` 或已編輯預覽後返回／重選觸發內嵌確認條（`#study-batch-guard`）；`saveLearning()` 失敗時保留所有編輯與勾選、於狀態卡提供「`重試寫入`」並發送持續錯誤 Status Toaster，僅實際寫入成功後才發送本機成功通知。

### V1.8-D.3 Import & Backup Data Safety（備份安全還原與 D.2 局部精修）

- **備份還原安全邊界（`#backup-import-dialog`）**：接入 V1.4.3 `data-course-glass` 霧面玻璃（`28px` 圓角、不套用 5 MB 題庫限制、維持單檔還原），於預覽區顯示還原資料摘要與「`先匯出目前資料`」提醒；確認還原改採「前置檢查 → 寫入課表 → 延後同步寫入學習資料（失敗自動復原原課表並驗證）→ 雙重成功後才提交記憶體與雲端同步」流程，若復原本身亦失敗則鎖定盲目重試並露出安全匯出入口。
- **D.2 局部視覺與邊界修正**：不更動全站 V1.4.3 材質 Token，僅微調 `#study-batch` 狀態卡／清單襯底與淺色手機 `#study-batch-body` 閱讀層提升可讀性；於 `#study-batch` 與 `#backup-import-dialog` 內將 `#toast-container` 上移至 `bottom: calc(108px + env(safe-area-inset-bottom, 0px))` 徹底避讓底部操作列；補齊知識庫目標章節刪除檢查與背景資料異動暫停確認。

### V1.8-R.1 Real Device Refinement（iPhone 實機四項精修）

- **編輯課堂表單與日期欄（`#day-edit-dialog`、`#reschedule-dialog`）**：以 `.date-field` 與全站 `input[type=date]` 尺寸收斂修正 iOS Safari 原生日期欄右側溢出，`#day-edit-form` 採單欄 `minmax(0, 1fr)` 使日期、時間、內容、學習室科目與章節左右邊界完全齊平（`0px` 差），日期與時間皆配低調右箭頭；移除關閉鈕觸控焦點框（保留 `:focus-visible`）並統一接入 V1.4.3 霧面玻璃。
- **當日課程內外三基準對齊（`#panel-r`）**：以共用變數（`--day-card-pad`、`--day-check-col`、`--day-dot-col`、`--day-col-gap`）建立外側邊、科目色點與文字三條垂直基準線（`0px` 差）；「當日課程」靠左與「已完成 X / Y 堂」同列靠右，提醒事項卡片保留前置留白對齊色點與文字（不加虛假勾選鈕），課程分隔線不橫跨勾選區，關閉 `×` 收斂為中性樣式。
- **時間設定 Single Active Picker（`#lesson-time-dialog`，方案 A）**：改採置中 V1.4.3 霧面玻璃單一滾輪設計（手機／iPad／桌面共用）：右上角中性 `×`、重用 `pillMotion` 之開始／結束摘要滑動膠囊（獨立草稿、`tabular-nums`、切換不覆寫且未設定結束不自動寫入 `00:00`）、單一 5 列小時／分鐘滾輪配連續水平 Mist Teal 選定帶與自然漸淡遮罩、真實課程長度與獨立「清除結束時間」，完整保留 `00:00` 有效時間語意與既有驗證規則。
- **Command Palette Compact Frosted Search（`#global-search-dialog`）**：正式接入 V1.4.3 霧面玻璃（實測真實透色）並改採 `height: fit-content` 使空搜尋依預設 4 項單行快捷操作（`今日複習`、`快速排課`、`新增課程`、`本週回顧`）自然收縮；其餘 6 項收納於原面板「所有操作（另有 6 項）」可展開／收合並保護 `aria-activedescendant`；縮短提示為「搜尋或輸入指令…」，手機上限 `75dvh` 並依 `--keyboard-viewport-height` 避讓軟鍵盤，完整保留全部 10 項直接搜尋與 V1.8-C.2／C.3 防護機制。

### V1.8-R.2 Form Spacing & PWA Update Fix

- **表單比例間距系統（Proportional Spacing System，1 : 2 : 4）**：確立未來表單與彈窗精修之共同間距規範，皆由基準單位 `--form-unit`（預設 `var(--sp-2)` = `8px`）成比例推導，不得任意微調單一欄位，並避免父層 `gap` 與個別 `margin`／`padding` 疊加：
  - **1×（`8px`，`--form-label-gap`）**：標籤至對應輸入框／控制項。
  - **2×（`16px`，`--form-field-gap`）**：同區塊內相鄰欄位群組之間（含區塊標題至首欄）。
  - **4×（`32px`，`--form-section-gap`）**：獨立功能區塊之間（如基本資料區至「對應章節（選填）」、末欄至底部操作列）。
  - 若因裝置需縮放基準單位，三層間距須同比例維持 `1 : 2 : 4`。本輪已於 `#day-edit-form` 與 `#reschedule-form` 落地並補齊 `label:has(+ .date-field)`，五種視口實測精準符合 `8 / 16 / 32px`、等寬 `0.00px` 差、零溢出。
- **PWA 更新生命週期修正（`sw.js` `v37` 與 `index.html`）**：移除 `sw.js` `activate` 階段於 `caches.delete()` 後之冗餘 `SW_UPDATED` 廣播（避免重整後競態重複觸發更新提示），統一由標準 `waiting`＋`controllerchange` 搭配 `WeakSet` 防重複監聽、`swReloading` 單次重載鎖定與 6 秒切換逾時重試保護控制更新流程。

### V1.9-A Time Ring Foundation（無外框專注計時基礎架構）

- **今日頁面 Frameless Compact Layout（方案 B）**：置於 `#today-modular` 最上方（`#today-time-ring`），完全無外層背景卡片、無外框、無陰影與裝飾漸層，圓環直接融入頁底（淺色 `#E9EDF2`／深色 `#1C1E21`），與下方四摘要網格保留 `32px` 獨立功能區塊間距；寬版限制最大寬度（`29rem`）不強制拉伸。
- **60 刻度原生 SVG Time Ring**：今日精簡環直徑 `118px`（`<= 359px` 收斂為 `112px`），完整專注面板大型環 `220px`。60 刻度一律代表「今日有效學習時間／每日目標」（非固定 60 分鐘），已達成採 Mist Teal（`var(--brand-accent)`）、未達成採既定冷灰（`var(--ring-track)`）；未設定目標時全部維持中性刻度且不顯示虛假百分比；超過 100% 時圓環保持 60 刻度全滿而百分比顯示真實數值；採 `tabular-nums`，無持續旋轉或呼吸光效，完整尊重 `prefers-reduced-motion`。
- **三座 V1.4.3 霧面玻璃彈窗與共用機制**：
  - `#time-ring-subject-dialog`（科目確認）：重用現有 `S.courses`（`course:<id>`）與不重複之 `studyRoom.librarySubjects()`（`library:<name>`）及預設 `uncategorized`（`未分類`），不新建獨立科目管理系統；自動帶入上次有效科目，原科目刪除後歷史紀錄保留名稱與色彩快照且新計時安全回退未分類；開始後不可中途切換科目。
  - `#time-ring-focus-dialog`（完整專注學習面板）：依序呈現標題與 `×`、科目色點、60 刻度大環（中央顯示本次 `HH:MM:SS`）、狀態、今日累計與目標達成率、暫停／繼續與結束按鈕；關閉 `×`／`Escape`／遮罩僅關閉面板不停止計時。
  - `#time-ring-goal-dialog`（每日學習目標）：重用 `createPickerWheel`（Single Active Picker 滾輪引擎），支援 `30 分鐘`至 `12 小時`（每 `15 分鐘`一階）與關閉目標；目標變更採 `goalHistory` 按日記錄，不覆寫過去日期歷史目標。
- **學習日期、時區與資料邊界策略**：
  - 以持久化時間戳記與有效區段陣列（`segments: [{ startMs, endMs }]`）作為唯一計時真相，禁止以 `setInterval` 累加；暫停時間不計入有效時長，系統時間異常倒退（`> 60s`）自動進入安全 `recovery` 狀態防負數。
  - 跨午夜計算採用本機日曆日期（`localDateKey`，與全站行事曆及週回顧一致），透過 `splitSegmentsByLocalDate()` 將每段有效學習區段依當地午夜邊界精確拆分至各日並固化於 `dailyBreakdown`；已完成紀錄不因後續更換裝置時區而追溯重分類（跨裝置多時區同步完整政策留待 V1.9-B）。
  - 本輪採獨立版本化本機儲存鍵 `cadenza-time-ring-v1:<owner>`（`guest`／`uid:<uid>`）單鍵原子提交，搭配 `cadenza-time-ring-v1:lock:<owner>` 與 `storage` 監聽防護同瀏覽器多分頁競爭與帳號切換隔離；不修改 `course-tracker-v1`、`studyos-learning-v1`、Firebase schema、`syncJournal` 或 `cadenza-backup-recovery-v1`，並於帳號備份區與匯入彈窗明確標示本階段備份尚未包含專注計時紀錄。

### V1.9-A.1 Visual Hierarchy & Design System Refinement

- **四級視覺層級（Elevation System，對齊本機 `~/WebDesignStandards/001-elevation-radius.md` DS-001）**：
  - **L1 Flat（`--surface-l1`、`--shadow-flat: none`）**：頁底平鋪內容、表單輸入欄（移除淺色搜尋欄多餘卡片陰影）、巢狀平鋪區塊與 Time Ring 無外框區（`#today-time-ring`），僅於必要處使用低對比細框（`--border-l1`）。
  - **L2 Raised Card（`--surface-l2`、`--shadow-raised`）**：今日摘要卡、行事曆主面板與側欄、我的課程卡片（含 Usage Meters）、學習室模組卡片與歷屆試卷卡，採淺色接觸＋環境雙層柔影與深色微弱頂部高光＋極輕接觸影；深淺色統一 `--card-radius: 28px`（修正深色 `#panel-cal` 與側欄原為 `18px` 之不一致），巢狀於詳情面板／彈窗內時維持 `--shadow-flat` 避免陰影疊加。
  - **L3 Popover / Floating（`--surface-l3` / `--surface-l3-glass`、`--shadow-floating`）**：`#account-panel`、`.today-task-menu`、`.time-ring-menu`、`.paper-actions-menu-panel` 統一收斂為 `16px`（`--radius-lg`）與三層柔影（接觸＋過渡＋環境）；`.toast` 與 `#install-banner` 共用 `--shadow-floating` 與 `--border-l3`，深色採更明亮之 `#31353a` / `rgba(49,53,58,.92)` 霧面材質明確區分於 L2 `#292c30`。
  - **L4 Modal / Dialog（`--surface-l4`、`--shadow-overlay`）**：完整保留 V1.4.3 真實霧面玻璃（底板透明度、`backdrop-filter`、`28px` 圓角、遮罩、堆疊順序與降透明備援），統一收斂為多層彈窗陰影與高光細邊。
- **基礎圓角（`6 / 12 / 16px`）與巢狀同心圓角**：建立 `--radius-sm: 6px`、`--radius-md: 12px`、`--radius-lg: 16px`，收斂散落小／中／浮動元件圓角；選單項目與彈窗內巢狀容器（`#account-panel` 項目、`.today-task-menu-item`、`.time-ring-menu-item`、`#today-detail-dialog` 內 Goal Rings／任務群組、`#study-batch` 狀態卡／拖放區／清單與 `.tr-focus-guard`）採 `max(0px, calc(R_outer - Padding))` 同心推導。完整保留膠囊導覽、滑動分段控制、圓形關閉鈕、色點、Time Ring／Goal Rings、全圓角按鈕與 V1.4.3 28px 玻璃彈窗／主模組卡片例外。
- **深色模式四級冷石墨表面層次**：保留 Mist Edition 冷石墨色票與 Mist Teal 點綴，建立 L0 Canvas `#1c1e21` → L1 `#23262a` → L2 `#292c30` → L3 `#31353a`（霧面 `rgba(49,53,58,.92)`）→ L4 `#35393e`（實底備援，玻璃維持 V1.4.3 `.82`/`.93`）的遞進明度與低對比細框（`.07`／`.09`／`.13`／`.14`），消除舊版 `.44`/`.48` 濃黑外影。

### V1.9-B.1 Adaptive Timer Capsule（全站自適應浮動計時膠囊）

- **單一引擎視圖層**：僅訂閱 `window.cadenzaTimeRing`（`subscribe`＋輕量 `onTick` 刷新），不建立第二套計時器或平行狀態；不提供直接結束鈕防誤觸，點擊暫停／繼續直接操作引擎且不展開彈窗，點擊膠囊本體開啟 `#time-ring-focus-dialog` 並保留焦點返回。
- **L3 霧面全圓角材質**：採用 A.1 L3 浮動語意 Token（`--surface-l3-glass`、`--border-l3`、`--shadow-floating`、`blur(18px) saturate(1.18)`、全圓角 `var(--r-pill)` 例外、`tabular-nums` 等寬數字防寬度跳動）；進行中採 Mist Teal 色點、暫停採中性灰點、`saving`／`recovery` 採語意狀態色與明確待儲存／復原提示，無呼吸燈或高耗能動畫，保留 `prefers-reduced-motion` 與 `prefers-reduced-transparency` 備援。
- **幾何自適應配置**：手機（`< 768px`）及 Header 右欄可用空間不足（`< 144px`，如 iPad 直向窄視窗）自動採底部置中浮動膠囊（距 `.bottom-nav` 精確 `8px`、含單行省略科名與 `44×44` 觸控操作鈕，同步增加手機捲動末端安全距 `+64px` 並上移 Status Toaster／PWA 橫幅）；iPad 橫向與桌面 Header 空間充裕時停駐於搜尋鈕左側精簡顯示色點、時間與操作鈕，不擠壓品牌、導覽與工具鈕。
- **靜默避讓規則**：`idle`、今日主頁且 `#today-time-ring` 可見、開啟任何 Modal／Dropdown、手機軟鍵盤（`data-keyboard-viewport`）或限時模擬考進行中皆自動隱藏膠囊，僅切換顯示且絕不影響計時狀態。

### V1.9-B.2 Cross-device Sync & Conflict Protection（跨裝置同步與衝突保護）

- **專屬 Firestore 路徑與單一引擎**：於 `users/{uid}/data/timeRing`（協調狀態、`revision`、`lastOpId`、`activeSession`、`dailyGoal`、`goalHistory`、`closedSessionIds`）與 `users/{uid}/data/timeRing/sessions/{sessionId}`（不可變已完成紀錄與固化 `dailyBreakdown`）建立獨立同步層；零修改既有課表、學習室與 `syncJournal` 格式，計時過程零高頻寫入，僅於狀態轉換以單次 `runTransaction` 提交。
- **競爭、離線與衝突保護**：連線同時開始收斂為單一有效 Session；同時結束與遺失回應重試採 `opId`＋`sessionId` 雙重冪等確保僅建立 1 筆紀錄；過期裝置不得復活已結束 Session；雙裝置離線建立不同 Session 時保留兩筆原始資料於 `conflicts[]`（不重複計入統計）並提供簡潔「保留此紀錄／捨棄此筆」確認 UI。
- **無干擾同步回饋**：正常同步不顯示常駐圖示；僅於待同步、雲端失敗或衝突時呈現低干擾提示與重試／檢視入口（沿用 A.1 語意 Token 與比例間距），並透過 Status Toaster 誠實區分本機成功、離線待同步、雲端失敗與完整同步成功。

### V1.9-B.2-R Radius System, Grouped List & Hover Standard（長期設計規範）

- **Cadenza 全站圓角層級（深淺色統一）**：
  - `6px`（`--radius-sm`）：小型標籤、徽章、選項代號與題號格。
  - `8px`（`--radius-row`）：輕量群組內之互動列與 Hover／Active 背景（`max(0px, calc(12px - 4px))`）。
  - `12px`（`--radius-md`）：輕量群組清單容器（當日課程、提醒事項）、多行輸入與彈窗內巢狀次級容器。
  - `16px`（`--radius-lg`）：Popover、浮動選單與 Status Toaster（由 `22px` 收斂至 `16px`）。
  - `24px`（`--radius-card` / `--card-radius`）：主要模組卡片、月／週曆面板、當日課程側欄與 V1.4.3 大型霧面玻璃彈窗（由 `28px` 收斂至 `24px`，完整保留玻璃底板、模糊與遮罩參數）。
  - **功能性膠囊強制例外（`--r-pill: 999px`）**：所有單行操作按鈕（安排課程、新增課程、開始學習、暫停／繼續、儲存／確認等）、月／週切換、Header／底部導覽與浮動計時膠囊一律維持全圓角，不得改為一般矩形圓角；圓形圖示鈕、色點與圓環維持圓形。
- **輕量群組清單與同色系互動態（當日課程與提醒事項共用）**：外層 Day Panel 採 `24px` L2 表面，內部課程與提醒事項統一採 `12px` 內嵌群組（`--group-surface`、低對比細框、零外部陰影）＋透明內容列（`8px` 同心圓角、相鄰細分隔線、末項無分隔線），兩區科目色點垂直齊平（`0px` 差，提醒事項不加假勾選鈕）；互動態統一使用 `--row-hover-bg`／`--row-active-bg`（淺色微量加深、深色微量提亮，`:hover` 限 `@media (hover:hover) and (pointer:fine)` 防觸控殘留，零位移動畫，保留 `:focus-visible`）。
- **窄側欄容器自適應（`@container day-list (max-width: 280px)`）**：不加寬側欄、不壓縮月曆；當課程清單可用寬度 `<= 280px`（如 iPad 橫向 `1180×820` 之 `253px` 側欄），編輯與刪除鈕自動移至內容列下方靠右對齊，上方完整保留科目名稱自然換行與不折行時間區間（`white-space: nowrap`）。

### V1.9-B.3 Session Recovery & Long-duration Guard（長時間計時提醒與異常修正）

- **學習時間確認彈窗（`#time-ring-guard-dialog`）**：採 V1.4.3 真實霧面玻璃（`data-course-glass`＋`data-app-dialog`、`24px` 圓角、巢狀 `12px` 摘要與日期分配預覽卡、`8/16/32px` 比例間距、全數單行按鈕維持 Full Radius `999px`），不新增品牌色。
- **6 小時有效門檻與防騷擾**：僅計算有效學習區段（不含暫停時間），每增加 6 小時提示一次，不強制停止或扣除時間；提醒確認採裝置本機持久化（`cadenza-time-ring-guard-v1:<owner>`）零額外雲端寫入，並避讓限時模擬考、開啟中彈窗與編輯中表單。
- **跨午夜前段裁減策略**：異常時間修正重用 `createPickerWheel`，採時間順序前段保留（`trimSegmentsToActiveMs`）裁減忘記關計時的尾端，不憑空新增區段、不將跨日時間歸入今日，即時顯示日期分配預覽，並保留 `originalActiveMs`／`originalSegments` 供追溯與 `saving` 失敗安全重試。

### V1.9-B.2-R.1-A / R.1-B Card Scale Hover & Soft Inset Standard（長期設計規範）

- **三類元件互動分層與中心放大 Hover（`scale(1.02)`）**：
  - **可點擊獨立卡片**（`.today-summary-grid .today-tile`、`.course-overview-card.wide-course-row`、`.study-focus-card`、`#study-home-cards .study-picker-card`）：採 `transform-origin: center center`，僅於 `@media (hover:hover) and (pointer:fine)` 啟用 `transform: scale(1.02)`（不使用 `translateY`）＋局部 `z-index: 2`＋柔和多層陰影升階（`--shadow-raised-hover`）＋微幅邊框提亮（`--border-l2-hover`），過渡 `220ms ease-out`，移除灰色覆蓋並維持原始 L2 表面與 `24px` 圓角；父層網格維持 `overflow: visible` 防陰影裁切。
  - **內部內容列**（當日課程、提醒事項、任務列、選單、搜尋列與 `.usage-meter-toggle`）：維持零縮放、零位移、零外影，僅於精準滑鼠 Hover 採極淡同色系 `--row-hover-bg`（`8px` 圓角）。
  - **固定工作面板**（月曆主面板、Day Panel、表單與 Modal）：維持靜止穩定不浮動。
- **Soft Inset 柔和內嵌群組（方案 B）**：`24px` 外層 Day Panel 內之當日課程（`.day-course-list`）與提醒事項（`#day-course-memos:has(.memo-card)`）採無完整描邊（`border: 0`）、零外影與接近外卡明度之 `--soft-inset-surface`（深色 `#25282C`、淺色 `#F3F5F7`），消除卡中卡描邊衝突；群組採協調之 `12px` 圓角，內部 `4px` 內縮之互動列維持同心 `8px` 圓角與色點垂直齊平。
- **無障礙與觸控保護**：遵循 `@media (prefers-reduced-motion:reduce)` 停用縮放與過渡；觸控裝置不套用 Hover 縮放防殘留。

### V1.9-B.2-R.1-C Minimal Controls & Capsule Proportions（長期設計規範）

- **極簡無框工具控制（44×44px 觸控區分離）**：
  - **Header 搜尋（`#global-search-open`）**：`18px` 圖示、預設透明無描邊無外影，Hover 才呈現極淡 `--row-hover-bg`，保留 `44×44px` 操作區與 `:focus-visible`。
  - **Header 頭像（`#account-toggle` / `#account-photo`）**：`32px` 圓形頭像、無額外圓環與雙重邊框，`44×44px` 操作區與搜尋中心齊平且零重疊。
  - **新增加號（`#today-task-add`、`#wide-calendar-add`、`#panel-cal #phone-schedule-open`）與三點選單（`#calendar-more > summary`、`.time-ring-more`、`.today-task-more`、`.paper-actions-menu-btn`）**：加號採 `36px` 同色系無描邊圓底（`::before`）搭配 `44×44px` 操作區；三點選單採透明純圖示與 `44×44px` 操作區，與同區工具中心齊平。
- **舒展式月／週膠囊（`#panel-cal .view-toggle`）**：外層 `102×38px`（`r=19px`）、左右選項各 `48×32px`（`r=16px`）、等距 `3px` 內距，透過透明 `::after` 垂直擴展至 `44px` 操作高度（不重疊），完整保留 `pillMotion` 物理動畫。
- **帳號面板 Compact Theme Switch（`#account-panel .account-theme`）**：外層高 `32px`（`92×32px`、`r=16px`）、滑塊高 `28px`（垂直內距 `2px`）、`16px` 圖示，各選項維持獨立非重疊 `44×44px` 操作區並保留 `pillMotion`。

### V1.9-B.2-R.1-D 最終視覺整合鎖定（2026-12-19）

- 以上 R.1-A / R.1-B / R.1-C 規範（四級 Elevation、多層陰影、`scale(1.02)` `220ms ease-out`、`6/8/12/16/24px` Radius + Full Radius 單行膠囊、Soft Inset、`8/16/32px` 比例間距、`18px` 無框搜尋、`32px` 無外環頭像、`36px` 新增圓底、透明三點選單、`102×38px` 月／週膠囊、`92×32px` Compact Theme Switch、至少 `44px` 有效觸控區、V1.4.3 真實霧面玻璃與 Mist Edition 色票）為 **Cadenza 現行正式鎖定規格**（若早期歷史章節提及 `28px` 或舊版按鈕框線，一律以本鎖定規格為準）。

### V1.9-C.1 Learning History & Record Management（學習歷史與紀錄管理）

- **今日子頁面入口與 Soft Inset 日期分組**：於無外框 `#today-time-ring` 操作列與選單提供「學習歷史」入口，沿用既有今日子頁面導航（`openTodayDetail('history')`、支援「← 返回今日」與背景計時／浮動膠囊並存）；清單採 Soft Inset 無描邊群組（`12px` 圓角）＋透明內容列（`8px` 同心圓角、極淡 `--row-hover-bg`、零 Scale Hover）＋Full Radius 科目篩選膠囊＋分批載入（每批 30 筆，總時長仍依全部符合條件紀錄區間聯集計算）。
- **編輯與軟刪除玻璃彈窗**：`#time-ring-history-edit-dialog` 與 `#time-ring-history-delete-dialog` 沿用 V1.4.3 真實霧面玻璃（`24px` 圓角、`8/16/32px` 比例間距、Full Radius 按鈕）；滾輪舞台統一 `200px` 高／`40px` 列高使選取項精準置中於中央高亮帶（`0px` 誤差）。

### V1.9-C.2 Manual Entry & Record Integrity（手動補登與跨科重疊統計語意）

- **雙入口與 V1.4.3 補登彈窗**：於「學習歷史」標題右側新增 `#today-history-add`（沿用 R.1-C `36px` 柔和圓底＋`44×44px` 觸控區）並於今日 Time Ring 三點選單加入「手動補登」，共用 `#time-ring-manual-entry-dialog`（`24px` 霧面玻璃、Single Active Picker 雙欄滑動膠囊與 `200px`/`40px` 滾輪、明示跨午夜「隔日結束」確認與日期分配預覽、`source: 'manual'`，歷史清單採低調次級文字「補登」標記）。
- **區間聯集與跨科重疊統計語意（供 V1.9-C.3 承接）**：重疊檢查以真實有效 `segments` 計算（排除暫停空檔、已軟刪除、已捨棄 tombstone 與未確認衝突），保留原始紀錄不自動裁減；「全部科目」總時長採全體有效區段聯集，「單一科目」採該科目有效區段聯集，因此不同科目時段重疊時，各科獨立時長加總可能大於全體有效總時長（不擅自將重疊時段分配給單一科目）。

### V1.9-C.2-R Global Optical Alignment（全站光學對齊長期規範）

- **單行控制元件共同水平中心線**：同一列內的完成勾選圓圈、Checkbox、Radio、科目色點、主要文字、次級行內文字、編輯與刪除圖示及三點選單，必須共享同一條水平視覺中心線（以 `--row-axis-h: 44px`、`--row-line-h: 22px` 或 `1lh` 公式推導，幾何中心差原則上 `<= 1 CSS px`）。
- **多行內容對齊第一行**：多行文字換行時，前置勾選圈、科目色點、前置圖示與列尾操作按鈕一律鎖定對齊第一行主要文字的視覺中心，不得對齊整個多行區塊的高度中心，亦不得以固定高度裁切文字、縮小字體或縮減 `44px` 有效觸控區。
- **共用元件優先與資訊順序**：課程列統一採 `完成圈 → 科目色點 → 科目名稱 → 堂數`；同類元件優先透過共用 CSS 規則修正，禁止針對單一視窗堆疊大量 `margin-top` 或 `translateY` 補丁。
- **UI QA 驗收清單**：未來新增頁面或彈窗必須量測並確認單行／多行首行光學中心差 `<= 1 CSS px`、無過度提前換行且觸控區完整。

### V1.9-C.3 Learning Analytics & Study Insights（學習統計與趨勢分析）

- **整合於「本週回顧」之單一主捲動視圖**：於 `#today-weekly-content` 保留既有 Goal Rings、備考與待補課資訊，下方銜接 `#weekly-analytics`（不新增第五主導覽頁籤、不取代今日無外框 Time Ring），依序呈現：標題＋`本週／近四週` 膠囊切換、有效學習總時長＋上週同期等長比較（減少採中性色不作紅色失敗警告）、原生垂直長條圖（點擊／觸控／鍵盤皆可檢視下方即時摘要列，不依賴 Hover；支援單一目標虛線、歷史目標階梯線與近四週週目標加總）、每日平均與每日目標達成天數雙欄 Soft Inset 指標卡、各科目獨立水平長條圖（遵守 C.2-R `1lh` 色點首行光學對齊、最大科目為 `100%` 比例尺、跨科重疊顯示低調說明）與「查看學習歷史」Full Radius 入口。
- **唯讀統計口徑**：僅採已持久化有效紀錄之區間聯集（排除進行中計時、已軟刪除、已捨棄 tombstone 與未確認衝突；同 Session ID 取最高 `recordVersion`），固定週一至週日，未來日期不納入平均與目標分母，歷史目標依 `goalHistory` 生效日套用不回填過去。

### V1.9-Final-B Complete Backup & Atomic Recovery（完整備份與三階段復原檢查點）

- **單一帳號面板備份入口（`backupFormatVersion: 2`）**：沿用原有「匯出備份／匯入備份」與 `#backup-import-dialog`（V1.4.3 `24px` 霧面玻璃），向後相容舊版 v1 備份（不含 `timeRing` 時保留現有計時、歷史與目標）；匯入預覽明確顯示 Time Ring 新增／略過／保留較新與已刪除／待確認衝突／救援快照摘要，不新增獨立 Time Ring 備份按鈕。

## 功能與資料保護

- 課程新增、排課、編輯、刪除及完成狀態，以及今日備考推薦與優先排序、到期題、待加強題與考前重點，均沿用既有流程和進度計算。
- 整卷作答、草稿、續接與逐題檢討，以及每日作業、待辦、本週回顧、補課清單、提醒事項與備忘錄，移動入口時仍保留原有操作。
- 全站搜尋、帳號、雲端同步、資料備份及既有資料結構、儲存格式與功能邏輯照原規格運作。
