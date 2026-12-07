import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit';
import { api } from '../../app/api';

export const fetchAttendance = createAsyncThunk('attendance/fetchAttendance', async () => api.getAttendance());

export const saveAttendanceBatch = createAsyncThunk('attendance/saveAttendanceBatch', async records => {
  const existing = await api.getAttendance();
  const saved = [];
  for (const record of records) {
    const match = existing.find(item => item.studentId === record.studentId && item.subject === record.subject && item.date === record.date);
    if (match) saved.push(await api.updateAttendance({ ...match, ...record, id: match.id }));
    else saved.push(await api.createAttendance({ ...record, id: `att-${Date.now()}-${record.studentId}` }));
  }
  return saved;
});

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: { records: [], status: 'idle', saveStatus: 'idle', error: null, lastSaved: null },
  reducers: {
    markAttendance(state, action) {
      const incoming = action.payload;
      const index = state.records.findIndex(record => record.studentId === incoming.studentId && record.subject === incoming.subject && record.date === incoming.date);
      if (index >= 0) state.records[index] = { ...state.records[index], ...incoming };
      else state.records.push(incoming);
    },
    updateAttendance(state, action) {
      const { studentId, subject, date, status } = action.payload;
      const record = state.records.find(item => item.studentId === studentId && item.subject === subject && item.date === date);
      if (record) record.status = status;
    },
    hydrateAttendanceCache(state, action) {
      if (!state.records.length && Array.isArray(action.payload)) state.records = action.payload;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAttendance.pending, state => { state.status = 'loading'; state.error = null; })
      .addCase(fetchAttendance.fulfilled, (state, action) => { state.status = 'succeeded'; state.records = action.payload; })
      .addCase(fetchAttendance.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message || 'Could not load attendance.'; })
      .addCase(saveAttendanceBatch.pending, state => { state.saveStatus = 'loading'; state.error = null; })
      .addCase(saveAttendanceBatch.fulfilled, (state, action) => {
        state.saveStatus = 'succeeded';
        for (const incoming of action.payload) {
          const index = state.records.findIndex(item => item.studentId === incoming.studentId && item.subject === incoming.subject && item.date === incoming.date);
          if (index >= 0) state.records[index] = incoming;
          else state.records.push(incoming);
        }
        state.lastSaved = new Date().toISOString();
      })
      .addCase(saveAttendanceBatch.rejected, (state, action) => { state.saveStatus = 'failed'; state.error = action.error.message || 'Could not save attendance.'; });
  }
});

export const { markAttendance, updateAttendance, hydrateAttendanceCache } = attendanceSlice.actions;
export default attendanceSlice.reducer;

export const selectAttendanceRecords = state => state.attendance.records;
export const selectAttendanceSummary = createSelector([selectAttendanceRecords], records => ({
  total: records.length,
  present: records.filter(r => r.status === 'P').length,
  absent: records.filter(r => r.status === 'A').length,
  placed: records.filter(r => r.status === 'PL').length,
  engagement: records.filter(r => r.status === 'E').length
}));
export const selectAttendanceByStudent = createSelector(
  [selectAttendanceRecords, (_, studentId) => studentId],
  (records, studentId) => records.filter(record => record.studentId === studentId)
);
export const selectStudentAttendanceStats = createSelector(
  [selectAttendanceRecords, (_, students) => students],
  (records, students) => students.map(student => {
    const entries = records.filter(record => record.studentId === student.id);
    const counted = entries.filter(record => ['P', 'A'].includes(record.status));
    const attended = counted.filter(record => record.status === 'P').length;
    return {
      ...student,
      totalClasses: entries.length,
      present: entries.filter(record => record.status === 'P').length,
      absent: entries.filter(record => record.status === 'A').length,
      placed: entries.filter(record => record.status === 'PL').length,
      engagement: entries.filter(record => record.status === 'E').length,
      percentage: counted.length ? Math.round((attended / counted.length) * 100) : 0
    };
  })
);
