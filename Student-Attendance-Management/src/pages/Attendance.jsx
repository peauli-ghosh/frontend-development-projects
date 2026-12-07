import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CalendarDays, Save, CheckCheck, AlertCircle } from 'lucide-react';
import { studentSelectors } from '../features/students/studentsSlice';
import { markAttendance, saveAttendanceBatch } from '../features/attendance/attendanceSlice';
import { setFilter } from '../features/filters/filtersSlice';
import { STATUS_META } from '../utils/attendance';

const choices = ['P','A','PL','E'];
export default function Attendance() {
  const dispatch = useDispatch();
  const students = useSelector(studentSelectors.selectAll);
  const records = useSelector(state => state.attendance.records);
  const filters = useSelector(state => state.filters);
  const subjects = useSelector(state => state.subjects);
  const saveStatus = useSelector(state => state.attendance.saveStatus);
  const error = useSelector(state => state.attendance.error);
  const [draft, setDraft] = useState({});
  const [notice, setNotice] = useState('');
  const attendanceSemester = filters.attendanceSemester;
  const attendanceSection = filters.attendanceSection;
  const classStudents = useMemo(
    () => students.filter(student => student.semester === attendanceSemester && student.section === attendanceSection),
    [students, attendanceSemester, attendanceSection]
  );
  const currentRecord = studentId => records.find(record => record.studentId === studentId && record.date === filters.date && record.subject === filters.subject);
  const getStatus = student => draft[student.id] || currentRecord(student.id)?.status || '';
  const setStatus = (studentId, status) => {
    setDraft(current => ({ ...current, [studentId]: status }));
    dispatch(markAttendance({ studentId, date: filters.date, subject: filters.subject, semester: attendanceSemester, section: attendanceSection, status }));
  };
  const markAllPresent = () => {
    const updates = {};
    classStudents.forEach(student => { updates[student.id] = 'P'; dispatch(markAttendance({ studentId: student.id, date: filters.date, subject: filters.subject, semester: attendanceSemester, section: attendanceSection, status: 'P' })); });
    setDraft(current => ({ ...current, ...updates }));
  };
  const save = async () => {
    if (!classStudents.length) return setNotice('No students are registered for this class.');
    const recordsToSave = classStudents.filter(student => getStatus(student)).map(student => ({
      studentId: student.id, date: filters.date, subject: filters.subject, semester: attendanceSemester, section: attendanceSection, status: getStatus(student)
    }));
    if (!recordsToSave.length) return setNotice('Mark attendance for at least one student before saving.');
    const result = await dispatch(saveAttendanceBatch(recordsToSave));
    if (saveAttendanceBatch.fulfilled.match(result)) { setNotice(`Attendance saved for ${recordsToSave.length} students.`); setDraft({}); }
    else setNotice('Attendance could not be saved. Check that the JSON Server is running.');
  };
  const alreadySaved = classStudents.filter(student => currentRecord(student.id)).length;
  return <div className="page-stack">
    <div className="page-intro"><div><span className="eyebrow">CLASS REGISTER</span><h2>Mark attendance</h2><p>Choose a class and record each student's status.</p></div><div className="date-pill"><CalendarDays size={16}/>{new Date(filters.date + 'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</div></div>
    <section className="panel attendance-controls">
      <label>Date<input type="date" value={filters.date} onChange={e => dispatch(setFilter({key:'date',value:e.target.value}))}/></label>
      <label>Subject<select value={filters.subject} onChange={e => dispatch(setFilter({key:'subject',value:e.target.value}))}>{subjects.map(subject => <option key={subject}>{subject}</option>)}</select></label>
      <label>Semester<select value={attendanceSemester} onChange={e => dispatch(setFilter({key:'attendanceSemester',value:e.target.value}))}>{['1','2','3','4','5','6','7','8'].map(n=><option key={n} value={n}>Semester {n}</option>)}</select></label>
      <label>Section<select value={attendanceSection} onChange={e => dispatch(setFilter({key:'attendanceSection',value:e.target.value}))}>{['A','B','C','D'].map(n=><option key={n}>{n}</option>)}</select></label>
    </section>
    <section className="panel">
      <div className="attendance-head"><div><span className="eyebrow">DAILY REGISTER</span><h3>{filters.subject} <small>· Semester {attendanceSemester} · Section {attendanceSection}</small></h3><p>{classStudents.length} students · {alreadySaved} existing records for this session</p></div><button className="subtle-action" onClick={markAllPresent}><CheckCheck size={15}/> Mark all present</button></div>
      <div className="attendance-legend">{choices.map(code => <span key={code} className={`legend-status ${STATUS_META[code].className}`}>{code} · {STATUS_META[code].label}</span>)}</div>
      <div className="attendance-list">{classStudents.map((student,index) => <div className="attendance-row" key={student.id}><div className="student-identity"><span className="row-number">{String(index+1).padStart(2,'0')}</span><span className="student-avatar">{student.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</span><div><strong>{student.name}</strong><small>{student.id}</small></div></div><div className="status-options">{choices.map(code => <button key={code} className={`status-choice ${getStatus(student) === code ? `selected ${STATUS_META[code].className}` : ''}`} onClick={() => setStatus(student.id,code)} aria-pressed={getStatus(student) === code} title={STATUS_META[code].label}>{code}</button>)}</div></div>)}</div>
      {!classStudents.length && <div className="empty-state"><AlertCircle size={24}/><strong>No students in this class.</strong><span>Check the semester and section, or add students first.</span></div>}
      <div className="attendance-footer"><span>{classStudents.filter(student => getStatus(student)).length} of {classStudents.length} marked</span><button className="primary-btn" onClick={save} disabled={saveStatus === 'loading'}><Save size={16}/>{saveStatus === 'loading' ? 'Saving...' : 'Save attendance'}</button></div>
      {notice && <div className={`notice ${notice.startsWith('Attendance saved') ? 'success' : ''}`}>{notice}</div>}
      {error && saveStatus === 'failed' && <div className="inline-error">{error}</div>}
    </section>
    <p className="helper-note">A student's record is uniquely identified by student, subject and date. Saving again updates the existing entry instead of creating a duplicate.</p>
  </div>;
}
