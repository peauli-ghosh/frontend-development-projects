import { describe, it, expect } from 'vitest';
import reducer, { studentAddedLocal, studentUpdatedLocal, studentRemovedLocal, studentSelectors } from './studentsSlice';

describe('students reducer', () => {
  it('adds, updates and removes a student', () => {
    const student = {id:'TIU-1',name:'Test Student',department:'Computer Science',semester:'5',section:'A',email:'test@example.com'};
    let state = reducer(undefined, studentAddedLocal(student));
    expect(studentSelectors.selectAll({students:state})).toHaveLength(1);
    state = reducer(state, studentUpdatedLocal({...student,name:'Updated Student'}));
    expect(studentSelectors.selectById({students:state},'TIU-1').name).toBe('Updated Student');
    state = reducer(state, studentRemovedLocal('TIU-1'));
    expect(studentSelectors.selectAll({students:state})).toHaveLength(0);
  });
});
