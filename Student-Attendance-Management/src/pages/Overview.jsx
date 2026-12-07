import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Users, UserCheck, UserX, BriefcaseBusiness, CalendarCheck2, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import StatCard from '../components/StatCard';
import { studentSelectors } from '../features/students/studentsSlice';
import { selectAttendanceRecords, selectStudentAttendanceStats } from '../features/attendance/attendanceSlice';

const COLORS = ['#2c9b80', '#e07a63', '#b49bdf', '#e6b65f'];
export default function Overview({ setPage }) {
  const students = useSelector(studentSelectors.selectAll);
  const records = useSelector(selectAttendanceRecords);
  const stats = useSelector(state => selectStudentAttendanceStats(state, students));
  const today = new Date().toISOString().slice(0, 10);
  const todays = records.filter(record => record.date === today);
  const summary = useMemo(() => ({
    present: todays.filter(r => r.status === 'P').length,
    absent: todays.filter(r => r.status === 'A').length,
    placed: todays.filter(r => r.status === 'PL').length,
    engagement: todays.filter(r => r.status === 'E').length
  }), [todays]);
  const pieData = [{ name: 'Present', value: summary.present }, { name: 'Absent', value: summary.absent }, { name: 'Placed', value: summary.placed }, { name: 'Engagement', value: summary.engagement }].filter(item => item.value);
  const subjectData = useMemo(() => {
    const grouped = {};
    records.forEach(record => {
      grouped[record.subject] ||= { subject: record.subject.length > 15 ? record.subject.slice(0, 14) + '…' : record.subject, Present: 0, Absent: 0 };
      if (record.status === 'P') grouped[record.subject].Present += 1;
      if (record.status === 'A') grouped[record.subject].Absent += 1;
    });
    return Object.values(grouped).slice(0, 5);
  }, [records]);
  const below = stats.filter(student => student.totalClasses && student.percentage < 45);
  return <div className="page-stack">
    <div className="welcome-row"><div><span className="eyebrow">MONDAY MOTIVATION, EVERY DAY</span><h2>Good to see you, Peauli.</h2><p>Here’s what’s happening across your classes.</p></div><button className="primary-btn" onClick={() => setPage('attendance')}><CalendarCheck2 size={16}/> Take attendance</button></div>
    <div className="stats-grid">
      <StatCard label="Total students" value={students.length} detail="Registered in the system" icon={Users} tone="mint"/>
      <StatCard label="Present today" value={summary.present} detail="Marked present" icon={UserCheck} tone="blue"/>
      <StatCard label="Absent today" value={summary.absent} detail="Marked absent" icon={UserX} tone="peach"/>
      <StatCard label="Placement / engagement" value={summary.placed + summary.engagement} detail={`${summary.placed} placed · ${summary.engagement} official`} icon={BriefcaseBusiness} tone="lilac"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">SUBJECT OVERVIEW</span><h3>Attendance activity</h3></div><button className="text-button" onClick={() => setPage('reports')}>View reports <ArrowUpRight size={14}/></button></div>{subjectData.length ? <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={subjectData} barGap={5}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eeea"/><XAxis dataKey="subject" tick={{fontSize:10,fill:'#7d8b83'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:10,fill:'#7d8b83'}} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="Present" fill="#36a88b" radius={[5,5,0,0]}/><Bar dataKey="Absent" fill="#e78c76" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div> : <div className="empty-chart">Attendance activity will appear after records are added.</div>}</section>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">TODAY'S SNAPSHOT</span><h3>Class status</h3></div></div>{pieData.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height={180}><PieChart><Pie data={pieData} dataKey="value" nameKey="name" innerRadius={52} outerRadius={75} paddingAngle={3}>{pieData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{todays.length}</strong><small>entries</small></div></div><div className="legend-list">{[{name:'Present',value:summary.present,color:COLORS[0]},{name:'Absent',value:summary.absent,color:COLORS[1]},{name:'Placed',value:summary.placed,color:COLORS[2]},{name:'Engagement',value:summary.engagement,color:COLORS[3]}].map(item => <div key={item.name}><i style={{background:item.color}}/><span>{item.name}</span><strong>{item.value}</strong></div>)}</div></> : <div className="empty-chart">No attendance marked for today yet.</div>}</section>
    </div>
    <section className="panel risk-panel"><div className="panel-heading"><div><span className="eyebrow">ATTENTION REQUIRED</span><h3>Students below 45%</h3></div><button className="text-button" onClick={() => setPage('reports')}>Open analytics <ArrowUpRight size={14}/></button></div>{below.length ? <div className="risk-list">{below.slice(0,4).map(student => <div key={student.id}><span className="student-avatar">{student.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</span><div><strong>{student.name}</strong><small>{student.id} · Semester {student.semester}</small></div><b className="low-percent">{student.percentage}%</b></div>)}</div> : <p className="calm-message">No students are currently below the 45% threshold in recorded classes.</p>}</section>
  </div>;
}
