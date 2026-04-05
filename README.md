# Equinox — Finance Dashboard UI

A modern, responsive personal finance dashboard built as a frontend development showcase. Equinox transforms financial data into intuitive visualizations and clean, interactive interfaces — demonstrating component architecture, state management, and polished UI/UX design.

> **Live Demo**: _[https://equinox-ui.vercel.app/]_  
> **Repository**: [github.com/MAKINEEDI05/equinox](https://github.com/MAKINEEDI05/equinox)

---

## 🚀 Getting Started

### Prerequisites
- Node.js and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/MAKINEEDI05/equinox.git
cd equinox

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

---

## 🧭 Approach & Design Decisions

### Philosophy
The goal was to build a dashboard that feels **intuitive and visually premium** while keeping the codebase **modular, typed, and scalable**. Rather than building a minimal prototype, I focused on creating an experience that demonstrates real-world frontend engineering practices — from component decomposition and centralized state to responsive layouts and micro-interactions.

### Key Design Choices
- **Component-First Architecture**: Every major UI element (modals, filter bars, charts) is isolated into reusable components with strict TypeScript props.
- **Centralized Data Layer**: All mock data lives in a single `mockData.ts` file with typed interfaces in `types.ts`, simulating a clean API contract.
- **CSS Variables + Tailwind**: Theme tokens are defined as CSS custom properties, enabling seamless dark/light mode switching without class duplication.
- **Dynamic Greeting**: The dashboard greeting adapts to the user's local time of day (morning, afternoon, evening).

---

## ✅ Requirements Fulfilled

### 1. Dashboard Overview
- **Summary cards** displaying Total Balance, Income, and Expenses with trend indicators (↑/↓ percentages).
- **Time-based visualization**: Interactive area chart showing balance trends over selectable periods (7D / 30D / 90D / 1Y).
- **Categorical visualization**: Animated donut chart breaking down spending by category (Housing, Food, Transport, etc.).
- **Recent transactions** widget with quick-glance transaction details.

### 2. Transactions Section
- Paginated transaction table displaying Date, Description, Category, Type, and Amount.
- **Filtering**: Multi-criteria filter bar with dropdowns for Type (Income/Expense), Category, and Date Range.
- **Search**: Real-time text search across transaction descriptions.
- **Sorting**: Clickable column headers for sorting by date or amount.
- **Export**: One-click export to CSV or JSON format.
- **Add/Edit/Delete**: Full CRUD operations via styled modal dialogs (Admin role only).
- **Empty state**: Graceful UI when no transactions match the active filters.

### 3. Role-Based UI (RBAC Simulation)
- A **Viewer / Admin toggle** is visible in the top navigation bar.
- **Viewer mode**: Read-only access — the "Add Transaction" button disables, and edit/delete actions are hidden from the table rows.
- **Admin mode**: Full interactive access — users can add, edit, and delete transactions through modal forms.
- Role state is managed globally via Zustand and persists across page navigation.

### 4. Insights Section
- **Highlight cards**: Top Spending Category, Biggest Single Expense, and Monthly Savings Rate displayed as stat cards.
- **Income vs Expenses bar chart**: Gradient-filled bars with rounded caps, custom glassmorphism tooltips, and summary KPI pills (Total Income, Total Spent, Net Saved).
- **Category breakdown**: Horizontal bar visualization ranking spending categories from highest to lowest.
- **Savings goal tracker**: Radial progress ring showing percentage toward a monthly savings target.
- **Monthly comparison**: Side-by-side income vs expense analysis across months.

### 5. State Management
- **Zustand** is used for global application state (theme preference, active role).
- Local component state (`useState`) manages page-specific concerns (filters, modals, pagination, dropdowns).
- All state is cleanly separated — global UI state vs. local interaction state — following best practices for maintainability.

### 6. UI/UX Quality
- **Responsive design**: Fully adaptive layouts from mobile (320px) to ultrawide (2560px+) using CSS Grid and Flexbox.
- **Dark / Light mode**: Complete theme system powered by CSS custom properties with a one-click toggle.
- **Micro-animations**: Hover effects, scale transitions, and smooth page transitions using the Motion library.
- **Glassmorphism design**: Frosted-glass card backgrounds with backdrop blur and layered shadows for depth.
- **Empty states**: Friendly illustrations and helper text when filters return no results.
- **Accessible**: Semantic HTML, proper heading hierarchy, and keyboard-navigable interactive elements.

---

## 🧩 Optional Enhancements Implemented

| Enhancement | Status |
|---|---|
| 🌙 Dark Mode | ✅ Full dark/light theme toggle |
| 📤 Export (CSV/JSON) | ✅ One-click export from Transactions |
| 🎞️ Animations & Transitions | ✅ Page transitions, hover effects, chart animations |
| 🔍 Advanced Filtering | ✅ Multi-criteria filters + real-time search |
| 📊 Multiple Visualizations | ✅ Area charts, bar charts, donut charts, radial rings |
| 🧱 Modular Components | ✅ Reusable modals, filter bars, and layout system |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI library |
| **Vite** | Fast build tool and dev server |
| **TypeScript** | Static typing and type safety |
| **Tailwind CSS v4** | Utility-first styling framework |
| **Zustand** | Lightweight global state management |
| **Recharts** | Composable charting library |
| **Motion** | Declarative animations |
| **Lucide React** | Consistent icon system |
| **React Router v7** | Client-side routing |
| **Radix UI** | Accessible UI primitives |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.tsx       # Main app shell (nav, header, sidebar)
│   │   ├── FilterBar.tsx    # Multi-criteria filter controls
│   │   ├── TransactionModal.tsx  # Add/Edit transaction form
│   │   ├── DeleteModal.tsx  # Confirmation dialog
│   │   └── ui/             # Base UI primitives
│   ├── data/
│   │   └── mockData.ts     # Centralized mock data layer
│   ├── pages/
│   │   ├── Dashboard.tsx    # Overview with charts and summary
│   │   ├── Transactions.tsx # Transaction table with CRUD
│   │   ├── Insights.tsx     # Analytics and visualizations
│   │   └── About.tsx        # Project info and creator profile
│   ├── store.tsx            # Zustand global state (theme, role)
│   ├── types.ts             # TypeScript interfaces
│   ├── routes.tsx           # Route definitions
│   └── App.tsx              # Root component
├── styles/                  # Global CSS and theme variables
└── main.tsx                 # Application entry point
```

---

## 👤 Author

**Lakshmi Narayana Makineedi**  
Frontend Developer

- GitHub: [github.com/MAKINEEDI05](https://github.com/MAKINEEDI05)
- LinkedIn: [linkedin.com/in/lakshmi-narayana-makineedi](https://www.linkedin.com/in/lakshmi-narayana-makineedi/)

---

## 📝 License

© 2026 Equinox. Built for demonstration and evaluation purposes.
