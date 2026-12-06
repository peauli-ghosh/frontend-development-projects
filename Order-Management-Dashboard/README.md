# Assignment 11 — Order Management Dashboard

A responsive order analytics dashboard built with React, Vite, Material UI and Recharts.

## Features

- Revenue, sales, orders and unique-customer summary widgets
- Revenue and sales trend line/area chart
- Order-status doughnut chart: Completed, Processing, Pending and Cancelled
- Working date-range, category and status filters
- Recent orders table that updates with the selected filters
- Responsive desktop, tablet and mobile layouts
- Local sample data; no API key, backend or account setup required

## Run locally

Open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Data

The dashboard uses a deterministic sample order dataset generated locally in `src/data/orders.js`. Filters and all summary/chart values are computed from that dataset. This keeps the assignment self-contained and immediately usable without an external service.

## Project structure

```text
Order-Management-Dashboard/
├── src/
│   ├── components/
│   │   ├── MetricCard.jsx
│   │   ├── OrdersTable.jsx
│   │   ├── StatusChart.jsx
│   │   ├── StatusChip.jsx
│   │   └── TrendChart.jsx
│   ├── data/
│   │   └── orders.js
│   ├── utils/
│   │   └── dashboard.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
