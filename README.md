# Fleming Laboratories — Financial Statement Viewer

A production-grade React application to view and manage financial statements for Fleming Laboratories Limited, built for the **finoscale** platform.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.jsx        # Top navigation bar
│   ├── Navbar.module.css
│   ├── CompanyHeader.jsx # Company info + "Add Year" button
│   ├── CompanyHeader.module.css
│   ├── FinancialTable.jsx # Main data table with all asset rows
│   ├── FinancialTable.module.css
│   ├── AddYearModal.jsx   # Modal form to add FY 2025 data
│   ├── AddYearModal.module.css
│   ├── FormField.jsx      # Reusable form input with ₹ prefix
│   └── FormField.module.css
├── data/
│   └── financials.js      # Source data (JSON) + row/form config
├── hooks/
│   └── useFinancials.js   # Custom hook — state & business logic
├── pages/
│   ├── FinancialsPage.jsx # Main page that composes all components
│   └── FinancialsPage.module.css
├── utils/
│   └── formatters.js      # formatINR, getCellValue, validateForm
├── App.jsx                # Root app shell
├── index.css              # Global styles + Google Fonts
└── main.jsx               # ReactDOM entry point
```

---

## ✨ Features

| Feature | Detail |
|---|---|
| **Financial Table** | Tabular display of 6 years (FY2019–FY2024) with section headers, subtotals, and grand totals |
| **Sticky column** | "Particulars" column stays fixed while scrolling horizontally |
| **Add Latest Year** | Button opens a modal form pre-scoped to FY 2025 |
| **Form Sections** | Fields grouped by: Net Fixed Assets, Capital WIP, Other Non-current, Current Assets |
| **Validation** | All fields required; must be valid non-negative numbers |
| **Auto Total** | Total Assets is auto-calculated from entered values — no manual entry |
| **Dynamic Column** | FY 2025 column appears with a "NEW" badge and distinct highlight |
| **Keyboard UX** | Press `Escape` to close modal |

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | CSS Modules (zero runtime, scoped styles) |
| Fonts | Sora (headings) + DM Sans (body) via Google Fonts |
| State | React `useState` + custom hook |
| Data Persistence | In-memory (no backend required) |

---

## 📌 Assumptions

1. **Data scope**: Only the **Assets** section of the Balance Sheet is implemented, matching the provided screenshot and JSON structure.
2. **In-memory only**: Data is not persisted to localStorage or any backend — refresh resets to the original 6 years.
3. **FY 2025 once**: The "Add Latest Year Financials" button is hidden after FY 2025 is added to prevent duplicates.
4. **Total Assets**: Computed automatically as the sum of all entered asset fields — not a separate form input.
5. **Indian number formatting**: All figures are displayed in the Indian numbering system (e.g., 1,23,45,000.00).
6. **Figures unit**: All raw values in the JSON are in Rupees (no lakhs/crores conversion applied).
