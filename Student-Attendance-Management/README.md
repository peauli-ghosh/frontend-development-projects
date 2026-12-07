# Assignment 13 — Student Attendance Management System using Redux Toolkit

**Attendly** is a responsive student attendance portal inspired by the supplied faculty-app reference. It uses a light mint/teal visual language, a compact faculty sidebar, class register controls and clear attendance analytics.

## Run locally

Open the project folder in VS Code / PowerShell:

```powershell
npm install
npm run dev:all
```

This starts both required processes:
- Vite frontend: http://localhost:5173
- JSON Server API: http://localhost:3001

Keep this terminal running while using the app. Do not start only `npm run dev`, because the student and attendance forms need the JSON Server API. The project pins JSON Server 0.17.4 for the CRUD routes used here.

Use `Ctrl + C` to stop both processes.

## Build and test

```powershell
npm run build
npm test
```

## Features

### Student management
- Add, edit and delete student records
- Fields: student ID, name, department, semester, section and email
- Search by ID, name or email
- Filter by department, semester and section

### Attendance
- Select date, subject, semester and section (attendance class filters are independent from the student-directory filters)
- Load students registered for the selected class
- Mark Present (P), Absent (A), Internship Placed (PL) or Official Engagement (E)
- Change a previously selected status
- Mark all students present
- Save attendance to JSON Server
- Existing student + subject + date records are updated, not duplicated

### Analytics and reports
- Student and attendance summary cards
- Status distribution and subject activity charts
- Individual attendance percentages
- Configurable low-attendance threshold (default 45%)
- Daily / monthly report grouping
- Filters by student, subject, semester and date range
- CSV export of the filtered report

## Redux Toolkit implementation

| Requirement | Location |
|---|---|
| `configureStore()` | `src/app/store.js` |
| `createSlice()` | Students, attendance, filters and subjects slices |
| Reducers / actions | `studentsSlice.js`, `attendanceSlice.js`, `filtersSlice.js` |
| `useDispatch()` | Student, attendance and filter pages |
| `useSelector()` | Dashboard, tables, register and reports |
| Multiple slices | `src/features/` |
| Derived state | Attendance summaries and percentages |
| Memoized selectors | `attendanceSlice.js` and `utils/selectors.js` |
| `createAsyncThunk()` | Fetch students, CRUD student API and fetch/save attendance |
| `extraReducers` | Pending, fulfilled and rejected states |
| Middleware | `src/app/middleware.js` |
| Persistence | Filter preferences and attendance cache in localStorage; JSON Server stores records |
| Tests | Vitest reducer, selector and attendance-calculation tests |

## API endpoints

- `GET /students`
- `POST /students`
- `PUT /students/:id`
- `DELETE /students/:id`
- `GET /attendance`
- `POST /attendance`
- `PUT /attendance/:id`

## Attendance percentage rule

The percentage is calculated as:

`Present / (Present + Absent) × 100`

Internship Placed (PL) and Official Engagement (E) are tracked separately and excluded from the present/absent denominator. This keeps those two administrative statuses visible without treating them as a normal present or absent mark.

## Sample data

`db.json` includes sample students and attendance records dated in December 2026. You can edit or clear this file to use your own class data.

## Notes

- This is a local academic project. JSON Server is a mock REST API, not a production backend.
- Student and attendance changes are stored in `db.json` while the JSON Server is running.
- The app includes retry and error messaging if the local API is unavailable.
