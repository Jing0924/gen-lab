# gen-lab

以 React、TypeScript、Vite 與 Tailwind CSS 建置的小型工具站，提供密碼與台灣身分證字號產生介面（純前端、無後端）。

## 功能

- **密碼產生器**（`/`）：可調整長度、是否含大寫、數字與自訂特殊符號集，一鍵產生並複製到剪貼簿。
- **身分證字號產生器**（`/national-id`）：依內政部公開之地區碼與檢核規則產生符合格式的號碼；可選地區、性別或隨機。

## 技術棧

- [React](https://react.dev/) 19、[TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) 8、[Tailwind CSS](https://tailwindcss.com/) 4（`@tailwindcss/vite`）
- [React Router](https://reactrouter.com/) 7、[TanStack Query](https://tanstack.com/query) 5

## 需求

- [Node.js](https://nodejs.org/)（建議與開發時相同的 LTS 版本）

## 本機開發

```bash
npm install
npm run dev
```

預設開發伺服器由 Vite 啟動，終端機會顯示本機網址（通常為 `http://localhost:5173`）。

## 建置與預覽

```bash
npm run build
npm run preview
```

## 程式碼檢查

```bash
npm run lint
```

## 專案結構（精簡）

- `src/App.tsx` — 路由與頂部導覽
- `src/pages/PasswordGeneratorPage.tsx` — 密碼產生
- `src/pages/NationalIdGeneratorPage.tsx` — 身分證字號產生與檢核邏輯

## 免責說明

身分證字號產生器僅依演算法產生**格式上**通過檢核的號碼，供介面測試、教學或開發用途。**不得**用於偽造身分、詐欺或其他違法行為；產生之號碼與真實個資無關，使用者需自行遵守法規與服務條款。
