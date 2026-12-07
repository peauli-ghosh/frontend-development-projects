import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Overview from './pages/Overview';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import { fetchStudents } from './features/students/studentsSlice';
import { fetchAttendance, hydrateAttendanceCache } from './features/attendance/attendanceSlice';

const titles = { overview: 'Overview', students: 'Students', attendance: 'Attendance', reports: 'Reports' };
export default function App() {
  const dispatch = useDispatch();
  const [page, setPage] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const studentsStatus = useSelector(state => state.students.status);
  const attendanceStatus = useSelector(state => state.attendance.status);
  const [bootError, setBootError] = useState('');
  useEffect(() => {
    if (studentsStatus === 'idle') dispatch(fetchStudents()).unwrap().catch(error => setBootError(error.message || 'Could not connect to the local API.'));
    if (attendanceStatus === 'idle') {
      try { dispatch(hydrateAttendanceCache(JSON.parse(localStorage.getItem('attendly-attendance-cache') || '[]'))); } catch {}
      dispatch(fetchAttendance()).unwrap().catch(error => setBootError(error.message || 'Could not load attendance.'));
    }
  }, [dispatch, studentsStatus, attendanceStatus]);
  const loading = studentsStatus === 'loading' || attendanceStatus === 'loading';
  return <div className="app-shell"><Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/><main className="main-area"><Topbar title={titles[page]} setMobileOpen={setMobileOpen}/><div className="content-area">{bootError && <div className="api-banner"><strong>Local API connection issue.</strong> Start the project with <code>npm run dev:all</code> to load and save records. <button onClick={() => { setBootError(''); dispatch(fetchStudents()); dispatch(fetchAttendance()); }}>Retry</button></div>}{loading && <div className="loading-banner"><span className="tiny-loader"/> Syncing student and attendance records…</div>}{page === 'overview' && <Overview setPage={setPage}/ >}{page === 'students' && <Students/>}{page === 'attendance' && <Attendance/>}{page === 'reports' && <Reports/>}</div><footer className="app-footer"><span>ATTENDLY · STUDENT ATTENDANCE MANAGEMENT</span><span>Keep every record accounted for.</span></footer></main></div>;
}
