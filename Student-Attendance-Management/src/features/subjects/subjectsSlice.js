import { createSlice } from '@reduxjs/toolkit';

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: ['Data Structures', 'Database Management', 'Software Engineering', 'Computer Networks', 'Cyber Security', 'Web Technology'],
  reducers: {
    addSubject(state, action) {
      const name = action.payload.trim();
      if (name && !state.includes(name)) state.push(name);
    },
    removeSubject(state, action) { return state.filter(subject => subject !== action.payload); }
  }
});
export const { addSubject, removeSubject } = subjectsSlice.actions;
export default subjectsSlice.reducer;
