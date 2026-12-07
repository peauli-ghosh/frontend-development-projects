import { createSlice } from '@reduxjs/toolkit';

function readFilters() {
  try { return JSON.parse(localStorage.getItem('attendly-filters')) || {}; }
  catch { return {}; }
}
const saved = readFilters();
const initialState = {
  search: saved.search || '',
  department: saved.department || 'All',
  semester: saved.semester || 'All',
  section: saved.section || 'All',
  date: saved.date || new Date().toISOString().slice(0, 10),
  subject: saved.subject || 'Data Structures',
  attendanceSemester: saved.attendanceSemester || '5',
  attendanceSection: saved.attendanceSection || 'A',
  threshold: saved.threshold ?? 45,
  reportStudent: saved.reportStudent || 'All',
  reportSubject: saved.reportSubject || 'All',
  reportSemester: saved.reportSemester || 'All',
  reportFrom: saved.reportFrom || '',
  reportTo: saved.reportTo || '',
  reportPeriod: saved.reportPeriod || 'daily'
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter(state, action) { state[action.payload.key] = action.payload.value; },
    resetStudentFilters(state) { state.search = ''; state.department = 'All'; state.semester = 'All'; state.section = 'All'; },
    resetReportFilters(state) { state.reportStudent = 'All'; state.reportSubject = 'All'; state.reportSemester = 'All'; state.reportFrom = ''; state.reportTo = ''; state.reportPeriod = 'daily'; }
  }
});
export const { setFilter, resetStudentFilters, resetReportFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
