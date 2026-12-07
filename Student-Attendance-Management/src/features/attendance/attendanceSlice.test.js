import { describe, it, expect } from 'vitest';
import reducer, { markAttendance, updateAttendance, selectAttendanceSummary } from './attendanceSlice';
import { calculateAttendancePercentage, upsertAttendance } from '../../utils/attendance';

describe('attendance reducer and calculations', () => {
  it('creates one record for a student, subject and date and updates it rather than duplicating', () => {
    const first = { studentId: 'TIU-1', subject: 'Data Structures', date: '2026-12-07', status: 'P' };
    let state = reducer(undefined, markAttendance(first));
    state = reducer(state, markAttendance({ ...first, status: 'A' }));
    expect(state.records).toHaveLength(1);
    expect(state.records[0].status).toBe('A');
  });

  it('updates an existing attendance record', () => {
    let state = reducer(undefined, markAttendance({ studentId: 'TIU-2', subject: 'DBMS', date: '2026-12-07', status: 'P' }));
    state = reducer(state, updateAttendance({ studentId: 'TIU-2', subject: 'DBMS', date: '2026-12-07', status: 'PL' }));
    expect(state.records[0].status).toBe('PL');
  });

  it('summarizes attendance statuses', () => {
    const state = { attendance: { records: [
      {status:'P'}, {status:'P'}, {status:'A'}, {status:'PL'}, {status:'E'}
    ] } };
    expect(selectAttendanceSummary(state)).toEqual({ total:5, present:2, absent:1, placed:1, engagement:1 });
  });

  it('calculates percentage using present and absent classes', () => {
    expect(calculateAttendancePercentage([{status:'P'},{status:'P'},{status:'A'},{status:'PL'},{status:'E'}])).toBe(67);
    expect(calculateAttendancePercentage([{status:'PL'},{status:'E'}])).toBe(0);
  });

  it('upserts by student, subject and date', () => {
    const records = [{studentId:'S1',subject:'Maths',date:'2026-12-07',status:'P'}];
    const next = upsertAttendance(records,{studentId:'S1',subject:'Maths',date:'2026-12-07',status:'A'});
    expect(next).toHaveLength(1);
    expect(next[0].status).toBe('A');
  });
});
