import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Download, FileSpreadsheet, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { studentSelectors } from '../features/students/studentsSlice';
import { selectAttendanceRecords, selectStudentAttendanceStats } from '../features/attendance/attendanceSlice';
import { setFilter, resetReportFilters } from '../features/filters/filtersSlice';
import { STATUS_META } from '../utils/attendance';

const COLORS = ['#2c9b80','#e07a63','#b49bdf','#e6b65f'];
export default function Reports() {
  const dispatch = useDispatch();
  const students = useSelector(studentSelectors.selectAll);
  const records = useSelector(selectAttendanceRecords);
  const filters = useSelector(state => state.filters);
  const stats = useSelector(state => selectStudentAttendanceStats(state, students));
  const filtered = useMemo(() => records.filter(record => {
    const student = students.find(item => item.id === record.studentId);
    return (filters.reportStudent === 'All' || record.studentId === filters.reportStudent) &&
      (filters.reportSubject === 'All' || record.subject === filters.reportSubject) &&
      (filters.reportSemester === 'All' || record.semester === filters.reportSemester) &&
      (!filters.reportFrom || record.date >= filters.reportFrom) &&
      (!filters.reportTo || record.date <= filters.reportTo);
  }), [records, students, filters.reportStudent, filters.reportSubject, filters.reportSemester, filters.reportFrom, filters.reportTo]);
  const summary = useMemo(() => Object.fromEntries(['P','A','PL','E'].map(code => [code, filtered.filter(record => record.status === code).length])), [filtered]);
  const chartData = useMemo(() => {
    const map = {};
    filtered.forEach(record => {
      const key = filters.reportPeriod === 'monthly' ? record.date.slice(0,7) : record.date;
      map[key] ||= { date: key, Present: 0, Absent: 0, Placed: 0, Engagement: 0 };
      map[key][({P:'Present',A:'Absent',PL:'Placed',E:'Engagement'})[record.status]] += 1;
    });
    return Object.values(map).sort((a,b) => a.date.localeCompare(b.date));
  }, [filtered, filters.reportPeriod]);
  const low = stats.filter(student => student.totalClasses && student.percentage < Number(filters.threshold));
  const exportCsv = () => {
    const rows = [['Date','Student ID','Student Name','Department','Semester','Section','Subject','Status']];
    filtered.forEach(record => {
      const student = students.find(item => item.id === record.studentId);
      rows.push([record.date,record.studentId,student?.name || '',student?.department || '',record.semester,record.section,record.subject,STATUS_META[record.status]?.label || record.status]);
    });
    const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `attendance-report-${new Date().toISOString().slice(0,10)}.csv`; anchor.click(); URL.revokeObjectURL(url);
  };
  const pieData = [{name:'Present',value:summary.P},{name:'Absent',value:summary.A},{name:'Placed',value:summary.PL},{name:'Engagement',value:summary.E}].filter(item=>item.value);
  return <div className="page-stack">
    <div className="page-intro"><div><span className="eyebrow">ATTENDANCE INSIGHTS</span><h2>Reports & analytics</h2><p>Review attendance patterns and export filtered records.</p></div><button className="primary-btn" onClick={exportCsv}><Download size={16}/> Export CSV</button></div>
    <section className="panel report-filters"><div className="filter-bar"><label>Student<select value={filters.reportStudent} onChange={e=>dispatch(setFilter({key:'reportStudent',value:e.target.value}))}><option>All</option>{students.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label>Subject<select value={filters.reportSubject} onChange={e=>dispatch(setFilter({key:'reportSubject',value:e.target.value}))}><option>All</option>{[...new Set(records.map(r=>r.subject))].map(s=><option key={s}>{s}</option>)}</select></label><label>Semester<select value={filters.reportSemester} onChange={e=>dispatch(setFilter({key:'reportSemester',value:e.target.value}))}><option>All</option>{['1','2','3','4','5','6','7','8'].map(n=><option key={n} value={n}>{n}</option>)}</select></label><label>From<input type="date" value={filters.reportFrom} onChange={e=>dispatch(setFilter({key:'reportFrom',value:e.target.value}))}/></label><label>To<input type="date" value={filters.reportTo} onChange={e=>dispatch(setFilter({key:'reportTo',value:e.target.value}))}/></label><button className="clear-btn" onClick={()=>dispatch(resetReportFilters())}>Reset</button></div></section>
    <div className="report-summary-grid">{[{code:'P',label:'Present',color:'present'},{code:'A',label:'Absent',color:'absent'},{code:'PL',label:'Internship placed',color:'placed'},{code:'E',label:'Official engagement',color:'engagement'}].map(item=><div className={`report-stat ${item.color}`} key={item.code}><span>{item.label}</span><strong>{summary[item.code] || 0}</strong></div>)}</div>
    <div className="dashboard-grid report-charts">
      <section className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">RECORD DISTRIBUTION</span><h3>Attendance by date</h3></div><select className="compact-select" value={filters.reportPeriod} onChange={e=>dispatch(setFilter({key:'reportPeriod',value:e.target.value}))}><option value="daily">Daily</option><option value="monthly">Monthly</option></select></div>{chartData.length ? <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eeea"/><XAxis dataKey="date" tick={{fontSize:9,fill:'#7d8b83'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:10,fill:'#7d8b83'}} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="Present" stackId="a" fill={COLORS[0]}/><Bar dataKey="Absent" stackId="a" fill={COLORS[1]}/><Bar dataKey="Placed" stackId="a" fill={COLORS[2]}/><Bar dataKey="Engagement" stackId="a" fill={COLORS[3]} radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div> : <div className="empty-chart">No attendance records match these filters.</div>}</section>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">STATUS MIX</span><h3>Attendance breakdown</h3></div></div>{pieData.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height={180}><PieChart><Pie data={pieData} dataKey="value" innerRadius={50} outerRadius={73} paddingAngle={3}>{pieData.map((item,index)=><Cell key={item.name} fill={COLORS[index]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{filtered.length}</strong><small>records</small></div></div><div className="legend-list">{pieData.map((item,index)=><div key={item.name}><i style={{background:COLORS[index]}}/><span>{item.name}</span><strong>{item.value}</strong></div>)}</div></> : <div className="empty-chart">No data to display.</div>}</section>
    </div>
    <section className="panel"><div className="panel-heading"><div><span className="eyebrow">INDIVIDUAL PERFORMANCE</span><h3>Attendance percentage</h3></div><label className="threshold-control">Alert below <input type="number" min="0" max="100" value={filters.threshold} onChange={e=>dispatch(setFilter({key:'threshold',value:Math.min(100,Math.max(0,Number(e.target.value)))}))}/> %</label></div><div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>CLASSES RECORDED</th><th>PRESENT</th><th>ABSENT</th><th>PLACED</th><th>ENGAGEMENT</th><th>ATTENDANCE %</th></tr></thead><tbody>{stats.filter(student=>student.totalClasses).map(student=><tr key={student.id}><td><div className="person-cell"><span className="student-avatar">{student.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</span><strong>{student.name}</strong></div></td><td>{student.totalClasses}</td><td>{student.present}</td><td>{student.absent}</td><td>{student.placed}</td><td>{student.engagement}</td><td><span className={`percent-pill ${student.percentage < Number(filters.threshold) ? 'below' : 'healthy'}`}>{student.percentage}%</span></td></tr>)}</tbody></table></div>{low.length>0 && <div className="low-attendance-note"><TrendingDown size={16}/><span><strong>{low.length} student(s)</strong> are below your {filters.threshold}% attendance threshold.</span></div>}</section>
    <div className="report-footnote"><FileSpreadsheet size={15}/> CSV export includes all records matching the selected report filters.</div>
  </div>;
}
