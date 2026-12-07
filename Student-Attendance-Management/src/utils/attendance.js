export const STATUS_META = {
  P: { label: 'Present', className: 'present' },
  A: { label: 'Absent', className: 'absent' },
  PL: { label: 'Internship placed', className: 'placed' },
  E: { label: 'Official engagement', className: 'engagement' }
};

export function calculateAttendancePercentage(records) {
  const counted = records.filter(record => record.status === 'P' || record.status === 'A');
  if (!counted.length) return 0;
  return Math.round((counted.filter(record => record.status === 'P').length / counted.length) * 100);
}

export function upsertAttendance(records, incoming) {
  const index = records.findIndex(record => record.studentId === incoming.studentId && record.subject === incoming.subject && record.date === incoming.date);
  if (index < 0) return [...records, incoming];
  return records.map((record, i) => i === index ? { ...record, ...incoming } : record);
}
