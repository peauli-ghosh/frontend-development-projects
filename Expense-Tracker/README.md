# Moneta — Expense Tracker

A responsive personal finance and expense management application built using React, Vite, Recharts and Lucide React. Moneta provides an interactive dashboard for tracking income, managing expenses, monitoring financial activity and visualizing spending patterns.

The application features a modern dark-themed interface with warm charcoal backgrounds, orange accents, green financial indicators, rounded dashboard cards and interactive charts.

## Features

### 1. Dashboard Overview
- Total balance, income, expenses and net savings.
- Monthly financial summary.
- Cash-flow visualization.
- Recent transaction activity.
- Spending insights and savings rate.

### 2. Transaction Management
- Add income and expense transactions.
- Delete existing transactions.
- Search transactions by title, category or note.
- Filter transactions by category and transaction type.
- View transaction history.
- Export filtered transaction records as CSV.

### 3. Financial Analytics
- Expense breakdown by category using pie/donut charts.
- Daily expense trends using area charts.
- Income versus expense comparison using bar charts.
- Dynamic chart updates based on transaction data.

### 4. Wallet Management
- View demo wallet balance.
- Add funds through simulated transactions.
- Transfer funds through a local demonstration workflow.
- Maintain wallet activity history.

### 5. Card Management
- Add virtual demonstration cards.
- Freeze and unfreeze cards.
- Set a primary card.
- Remove existing cards.
- View card details and balances.

### 6. Calendar
- Monthly calendar navigation.
- Transaction date indicators.
- View transactions for selected dates.
- Add transactions directly from selected calendar dates.

### 7. Settings
- Dark and light theme switching.
- Compact layout preference.
- Notification preferences.
- Edit local profile information.

### 8. Notifications and Profile
- Notification dropdown displaying recent financial activity.
- Profile dropdown with editable display name and email.
- Keyboard shortcut support for search (`Ctrl + K` / `Cmd + K`).
- Automatic scrolling and highlighting of matching search results.

### 9. Help and Support
- Interactive frequently asked questions.
- Demonstration support panel.
- Basic application guidance.

### 10. Data Persistence
- Automatic data storage using browser `localStorage`.
- Persistent transactions, wallet balance, cards, profile and preferences.
- Data retained across browser sessions on the same device.

**Note:** Wallet transfers, virtual cards, profile management and notifications are frontend demonstrations. The application does not connect to real banking services, payment networks or backend authentication systems.

## Pages and Navigation

- Overview
- Transactions
- Analytics
- Wallet
- Cards
- Calendar
- Settings
- Help & Support

Each section is accessible through the sidebar navigation.

## Technologies Used

**Frontend**
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3

**Development Tools**
- Vite
- npm
- Visual Studio Code
- Git & GitHub

**Libraries**
- Recharts — Data visualization and interactive charts
- Lucide React — Icons

**Browser Storage**
- LocalStorage API

## Requirements

- Node.js 18.0 or newer
- npm (included with Node.js)
- Visual Studio Code

Node.js 20 LTS or newer is recommended.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/peauli-ghosh/frontend-development-projects.git
```

### 2. Navigate to the Project Directory

```bash
cd frontend-development-projects/Expense-Tracker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL provided by Vite, usually:

`http://localhost:5173`

## Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated production files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Data Management

Moneta uses browser `localStorage` to persist application data without requiring a backend or external database.

Transactions are stored under:

`moneta-expense-tracker-v1`

Additional application preferences and demonstration data are stored using separate Moneta storage keys.

Data is specific to the browser and device being used. Clearing browser site data will remove locally stored application information.

## Project Structure

```text
Expense-Tracker/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Development Focus

This project demonstrates practical frontend development concepts, including:

- Component-based React development.
- React Hooks and state management.
- Controlled forms and input validation.
- CRUD operations for transaction management.
- Dynamic data rendering.
- Search and filtering functionality.
- Data visualization using charts.
- Browser localStorage integration.
- Responsive web design.
- Event handling and interactive UI components.
- CSV file generation and export.
- Theme management and persistent user preferences.

## Future Enhancements

Potential improvements include:

- Backend integration and database management.
- User authentication and personalized accounts.
- Real financial account integration.
- Advanced budget planning.
- Recurring transaction management.
- Monthly financial reports and downloadable statements.

## Purpose

Moneta was developed as part of an Advanced Frontend Development assignment to apply React concepts in building a responsive, interactive and feature-rich financial management application.

The project focuses on practical frontend skills, data handling, reusable UI components, state management and interactive data visualization.

## Author

**Peauli Ghosh**

BCA (Hons.)  
Techno India University, Kolkata

GitHub: [peauli-ghosh](https://github.com/peauli-ghosh)

---

*Part of the Front-End Development Projects repository.*
