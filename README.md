# Front-End Development Projects

A growing collection of web development projects built to explore modern frontend development, user interfaces, application architecture, API integration, state management, authentication, and responsive design.

This repository contains individual projects developed with different concepts, technologies, and implementation approaches. Each project is maintained in its own directory with its own source code, documentation, and configuration.

## Projects

### 1. Portfolio

A responsive personal portfolio website built with React and Vite, featuring sections for introduction, education, skills, projects, and contact information.

**Tech:** React, Vite, JSX, CSS

### 2. Student Information Management

A student information management interface designed to organize and display student-related information through a responsive web application.

**Tech:** React, JavaScript, CSS

### 3. Employee Directory

An employee management application supporting employee creation, editing, deletion, searching, and temporary JSON-based data persistence.

**Tech:** React, JavaScript, JSON Server, CSS

### 4. Weather Dashboard

A weather application that integrates external weather APIs to provide current weather information, search functionality, weather-based visuals, air quality information, and responsive layouts.

**Tech:** React, Vite, REST API, JavaScript, CSS

### 5. Online Shopping App

A responsive e-commerce application featuring product browsing, search, categories, cart management, wishlist functionality, coupons, GST calculation, checkout flow, delivery information, and order history.

**Tech:** React, Context API, useReducer, JavaScript, CSS

### 6. Task Manager

A task management application focused on organizing tasks through routing, task creation, editing, completion tracking, and application-level state management.

**Tech:** React, React Router, JavaScript, CSS

### 7. Authentication System

A full-stack authentication application implementing real user registration, login, logout, protected routes, password hashing, JWT-based sessions, password strength validation, and persistent user authentication.

**Tech:** React, Vite, Node.js, Express, SQLite, JWT, bcrypt

### 8. Moneta – Expense Tracker

A responsive personal finance application designed to manage expenses, track transactions, monitor financial activity, and visualize spending patterns.

**Features:**
- Dashboard with financial summaries.
- Income and expense tracking.
- Transaction creation, editing, and deletion.
- Search and transaction filtering.
- Expense analytics and interactive charts.
- Wallet and card management interfaces.
- Calendar-based transaction tracking.
- CSV export.
- Local storage persistence.
- Theme and profile settings.

**Tech:** React, Vite, JavaScript, Recharts, Lucide React, CSS, Local Storage

### 9. Blog Application

A blog management application implementing CRUD operations through a mock REST API. Users can create, view, edit, delete, and search blog posts.

**Features:**
- Create and publish blog posts.
- Edit existing posts.
- Delete blog posts.
- View individual blog posts.
- Search posts by keyword.
- Support for text, images, and videos.
- Maximum content limit of 1,000 words.
- Loading indicators and API error handling.
- Empty-state handling.

**Tech:** React, Vite, Axios, JSON Server, REST API, JavaScript, CSS

### 10. Movie Search Application – Lumière

A movie discovery application integrating the OMDb API to search for movies and television series, explore movie information, and maintain a personal favorites collection.

**Features:**
- Movie and series search.
- Debounced search functionality.
- Movie details and information.
- IMDb ratings.
- Movie posters.
- Paginated search results.
- Add and remove favorites.
- Browse saved favorites.
- Responsive movie discovery interface.
- API loading and error handling.

**Tech:** React, Vite, OMDb API, REST API, JavaScript, CSS

### 11. React Dashboard – Order Management System

An analytics dashboard designed to monitor order management and visualize business performance through summary widgets, charts, and recent order information.

**Features:**
- Revenue, sales, orders, and customer summaries.
- Recent orders table.
- Revenue and sales trend visualization.
- Order status distribution using pie charts.
- Completed, processing, pending, and cancelled status indicators.
- Date range filtering.
- Category filtering.
- Order status filtering.
- Responsive dashboard interface.

**Tech:** React, Vite, Recharts, Material UI, JavaScript, CSS

### 12. Channel – E-Commerce Application

An e-commerce application developed using Redux Toolkit for centralized state management, product handling, cart operations, authentication, and order processing.

**Features:**
- Fetch products from the Fake Store API.
- Product browsing and category filtering.
- Product search, sorting, and filtering.
- Product detail views.
- Shopping cart management.
- Quantity updates.
- Subtotal, discounts, tax, and final price calculations.
- Simulated login and logout.
- Protected application views.
- Checkout workflow.
- Order confirmation and order history.
- Cart and preference persistence.
- Loading, success, error, and empty states.

**Redux Toolkit Implementation:**
- `configureStore()`
- `createSlice()`
- `createAsyncThunk()`
- `extraReducers`
- `createEntityAdapter()`
- Memoized selectors.
- Custom middleware.
- State persistence.
- Reducer, selector, and asynchronous flow testing.

**Tech:** React, Vite, Redux Toolkit, Fake Store API, REST API, JavaScript, CSS, Vitest

### 13. Attendly – Student Attendance Management System

A student attendance management application developed using Redux Toolkit to manage student records, attendance sessions, attendance analytics, and reports through centralized state management.

**Features:**

**Student Management**
- Add, edit, and delete student records.
- Student ID, name, department, semester, section, and email.
- Search by student name or ID.
- Filter by department, semester, and section.

**Attendance Management**
- Select attendance date and subject.
- Select semester and section.
- Display registered students for the selected class.
- Mark attendance as Present (P), Absent (A), Internship Placed (PL), or Official Engagement (E).
- Update existing attendance records.
- Prevent duplicate entries for the same student, subject, and date.

**Attendance Analytics**
- Total student count.
- Present and absent student summaries.
- Individual attendance percentages.
- Configurable low-attendance threshold.
- Subject-wise and date-wise attendance summaries.

**Reports**
- Daily and monthly attendance reports.
- Filter reports by student, subject, semester, and date range.
- Attendance percentage charts.
- CSV report export.

**Redux Toolkit Implementation:**
- `configureStore()`
- Multiple `createSlice()` implementations.
- `useDispatch()` and `useSelector()`.
- Reducers and actions.
- Derived state and memoized selectors.
- `createAsyncThunk()`.
- `extraReducers`.
- Custom middleware and action logging.
- Local storage persistence.
- Reducer, selector, and attendance calculation testing.

**Tech:** React, Vite, Redux Toolkit, JSON Server, Recharts, Lucide React, JavaScript, CSS, Vitest

---

## Repository Structure

Each project is maintained independently with its own source code and configuration.

```text
frontend-development-projects/
│
├── Portfolio/
├── Student-Information-Management/
├── Employee-Directory/
├── Weather-Dashboard/
├── Online-Shopping-App/
├── Task-Manager/
├── Authentication-System/
│
├── Expense-Tracker/
├── Blog-Application/
├── Movie-Search-Application/
├── Channel-Redux-Ecommerce/
├── Student-Attendance-Management/
│
└── README.md
```

Additional projects are maintained in their respective directories and will continue to be added over time.

## Development Focus

The projects in this repository cover a range of practical web development concepts, including:

- Responsive web design.
- React component architecture.
- State management.
- Redux Toolkit and centralized state management.
- React Router.
- REST API integration.
- Third-party API integration.
- Asynchronous JavaScript.
- Debouncing and search optimization.
- CRUD operations.
- Form handling and validation.
- Authentication and authorization.
- JWT-based sessions.
- Database integration.
- JSON-based APIs.
- Data visualization and interactive charts.
- Dashboard development.
- Data filtering and pagination.
- CSV export and data persistence.
- User interface and UX design.
- Light and dark themes.
- Responsive layouts for different screen sizes.
- Unit testing and application testing.
- Deployment and production configuration.

## Technologies

The repository primarily uses:

**Frontend**
- React
- Vite
- JavaScript
- JSX
- HTML5
- CSS3
- Material UI
- Lucide React

**State Management**
- Redux Toolkit
- Context API
- useReducer

**APIs and Backend**
- Node.js
- Express
- REST APIs
- Axios
- JSON Server
- SQLite
- JWT
- bcrypt

**Data Visualization and Testing**
- Recharts
- Vitest
- React Testing Library

**Development and Deployment**
- Git & GitHub
- Vercel
- Render

The technology stack varies depending on the requirements and purpose of each project.

## Running a Project

Each project contains its own setup and dependencies.

Navigate into the required project directory and install its dependencies:

```bash
npm install
```

Then start the development server:

```bash
npm run dev
```

For full-stack projects or applications using JSON Server, the frontend and backend may need to be started separately or through a combined development command.

Refer to the individual project's README for project-specific instructions.

## Deployment

Selected projects in this repository are deployed using platforms such as Vercel and Render.

Deployment configuration is maintained within the respective project directories.

## Purpose

This repository serves as an evolving collection of practical development work, experiments, and applications built while developing skills in modern web development.

Each project explores different development concepts, implementation approaches, and technologies, with an emphasis on building functional applications and improving practical programming skills.

New projects, technologies, and implementations will continue to be added over time.

## Author

**Peauli Ghosh**

BCA (Hons.)  
Techno India University, Kolkata

GitHub: [peauli-ghosh](https://github.com/peauli-ghosh)
