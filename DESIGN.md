---
version: alpha
name: StudyOS
description: "繁體中文備考、排課與試卷檢討工具"
colors:
  primary: "#151B20"
  background: "#E9EDF2"
  surface: "#FBFCFD"
  text: "#151B20"
  selection: "#CBE942"
  calendar-selected: "#DCE3E7"
  dark-background: "#26282C"
  dark-surface: "#2B2D31"
  dark-primary: "#FFC93C"
  dark-text: "#D9DADC"
typography:
  body:
    fontFamily: "Geist, system-ui, PingFang TC, Microsoft JhengHei, LINE Seed TW, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.58
rounded:
  sm: "14px"
  md: "18px"
  lg: "24px"
  light-card: "28px"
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

StudyOS 用於繁體中文排課、知識點複習、整卷作答與逐題檢討。以試卷原題號、日期與作答狀態組織資訊。手機先露出下一個可執行動作，寬版用額外空間並排內容與清單。

## 注意力與工作流

- 設計前先定義使用者當下的任務、目前所在的步驟，以及下一個最可能採取的動作。
- 同一畫面、同一步驟，最多讓三個項目同時爭取視線。通常用一個主要焦點，搭配最多兩項支援資訊或次要操作。頁面可以容納更多內容，透過分組、留白、字重與對比建立主次。
- 依工作順序安排資訊。把做決定所需的內容放在操作附近，進階設定、補充說明與歷史紀錄放在容易找到的次級位置。錯誤、未儲存狀態或交卷確認出現時，視覺優先順序應隨當下任務調整。
- 驗收時先看手機首屏，再看 iPad 與桌面。進入畫面後，應能快速回答「我在哪一步？」「現在要看什麼？」「接下來可以做什麼？」

### StudyOS 的應用例

- **今日頁**依當天安排，讓課程或備考其中一區成為主焦點，另一區和待辦維持容易掃讀。
- **整卷作答**時，題幹與選項是閱讀焦點，「下一題」是主要操作。題號、進度與 △ 保持可見，視覺份量比題目低。

## 淺色主題

- 基底使用冰霧銀灰 #E9EDF2，青檸 #CBE942 搭配墨黑字，用於選取及今日備考主操作。月曆和週曆的日期選取底為冷灰 #DCE3E7，今天的日期圓標固定青檸。選到今天時兩者並存。
- StudyOS 中性色使用冷白 #FBFCFD、正文 #151B20、輔助文字 #56616C 與細框 #DCE3E7。卡片、搜尋及導覽保留玻璃層次。主要卡片圓角 28px，同組基本間距 14px。
- 拉丁正文首選本機 Geist，繁中保留原系統字體。Pixelify Sans 限今日備考到期題數的數字。日期、時間及題號沿用正文字體。
- 答案和 △ 保留輪廓與標記。完成、正誤、警告及科目分類各自保留語意。深色沿用正式版炭灰、銀灰和暖黃，鍵盤焦點沿用 --ui-focus。

- 沿用 `.btn`、`.study-field`、`.study-actions` 和共用 `dialog`。主要動作用實底按鈕，次要操作沿用中性底。驗證與保存由原表單處理。
- 手機頁尾保留浮動導覽的安全區。長彈窗以一處為主要捲動區，重要操作保留可見，鍵盤焦點應可捲到操作列上方。
- 試卷以原題號定位。短題組直接呈現，長題組可以展開完整原文。檢討先看答案差異，詳解維持獨立欄位。
- 科目與章節使用原生下拉選單。日期與時間依現有平台元件處理，包含裝置原生欄位及既有的時分滾輪。

## 淺色今日主卡

- 有待上課清單時，主卡為課程清單。無此清單時，僅有主要操作的備考卡可成為主卡。已完成摺疊列和「前往學習室」空狀態維持原樣。
- 一般卡片沿用 88% 冷白。主卡的 --today-primary-fill 為 rgba(251,252,253,.80)，只調背景填色。冰霧銀灰平底不加模糊。保留原本 1px #DCE3E7 細邊和內側高光。
- --today-primary-shadow 依序使用 inset 0 1px 0 rgba(255,255,255,.86)、接觸陰影 0 2px 4px rgba(21,27,32,.055)、環境陰影 0 8px 22px rgba(21,27,32,.035)。
- 減少透明度、提高對比或強制色彩時採用 --surface 實底及 --field-border 細邊，尊重系統強制色彩。深色主題沿用原樣。
