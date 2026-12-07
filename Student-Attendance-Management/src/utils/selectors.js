import { createSelector } from '@reduxjs/toolkit';

export const selectFilteredStudents = createSelector(
  [state => state.students.ids.map(id => state.students.entities[id]), state => state.filters],
  (students, filters) => students.filter(student =>
    (!filters.search || `${student.id} ${student.name}`.toLowerCase().includes(filters.search.toLowerCase())) &&
    (filters.department === 'All' || student.department === filters.department) &&
    (filters.semester === 'All' || student.semester === filters.semester) &&
    (filters.section === 'All' || student.section === filters.section)
  )
);
