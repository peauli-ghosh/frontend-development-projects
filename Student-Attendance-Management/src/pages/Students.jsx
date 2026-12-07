import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Search, Pencil, Trash2, Users } from 'lucide-react';
import StudentForm from '../components/StudentForm';
import { createStudent, saveStudent, removeStudent, studentSelectors } from '../features/students/studentsSlice';
import { setFilter, resetStudentFilters } from '../features/filters/filtersSlice';

export default function Students() {
  const dispatch = useDispatch();
  const students = useSelector(studentSelectors.selectAll);
  const filters = useSelector(state => state.filters);
  const { mutationStatus, error } = useSelector(state => state.students);
  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const list = useMemo(() => students.filter(student => {
    const term = filters.search.toLowerCase();
    return (!term || `${student.id} ${student.name} ${student.email}`.toLowerCase().includes(term)) &&
      (filters.department === 'All' || student.department === filters.department) &&
      (filters.semester === 'All' || student.semester === filters.semester) &&
      (filters.section === 'All' || student.section === filters.section);
  }), [students, filters.search, filters.department, filters.semester, filters.section]);
  const save = async student => {
    // The Add button opens an empty object ({}) so modal itself is always truthy.
    // Only a modal containing an existing student ID represents edit mode.
    const isEditing = Boolean(modal?.id);
    const duplicate = students.some(item => item.id === student.id && (!isEditing || item.id !== modal.id));
    if (duplicate) return alert('A student with this ID already exists.');
    const action = isEditing ? saveStudent : createStudent;
    const result = await dispatch(action(student));
    if (action.fulfilled.match(result)) setModal(null);
  };
  const remove = async () => {
    await dispatch(removeStudent(deleteTarget.id));
    setDeleteTarget(null);
  };
  return <div className="page-stack">
    <div className="page-intro"><div><span className="eyebrow">STUDENT DIRECTORY</span><h2>Students</h2><p>Manage student profiles and class assignments.</p></div><button className="primary-btn" onClick={() => setModal({})}><Plus size={16}/> Add student</button></div>
    <section className="panel">
      <div className="filter-bar"><label className="search-field"><Search size={16}/><input placeholder="Search name, ID or email..." value={filters.search} onChange={e => dispatch(setFilter({key:'search',value:e.target.value}))}/></label><select value={filters.department} onChange={e => dispatch(setFilter({key:'department',value:e.target.value}))}><option>All</option><option>Computer Science</option><option>Information Technology</option><option>Electronics</option><option>Business Administration</option></select><select value={filters.semester} onChange={e => dispatch(setFilter({key:'semester',value:e.target.value}))}><option>All</option>{['1','2','3','4','5','6','7','8'].map(n=><option key={n} value={n}>Semester {n}</option>)}</select><select value={filters.section} onChange={e => dispatch(setFilter({key:'section',value:e.target.value}))}><option>All</option>{['A','B','C','D'].map(n=><option key={n}>{n}</option>)}</select><button className="clear-btn" onClick={() => dispatch(resetStudentFilters())}>Clear</button></div>
      <div className="table-meta"><span>{list.length} students found</span><span>Student records</span></div>
      {error && mutationStatus === 'failed' && <p className="inline-error">{error}</p>}
      <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>DEPARTMENT</th><th>SEMESTER</th><th>SECTION</th><th>EMAIL</th><th>ACTIONS</th></tr></thead><tbody>
        {list.map(student => <tr key={student.id}><td><div className="person-cell"><span className="student-avatar">{student.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</span><strong>{student.name}</strong></div></td><td className="id-cell">{student.id}</td><td>{student.department}</td><td>{student.semester}</td><td><span className="section-tag">{student.section}</span></td><td>{student.email}</td><td><div className="row-actions"><button onClick={() => setModal(student)} aria-label={`Edit ${student.name}`}><Pencil size={15}/></button><button className="delete-action" onClick={() => setDeleteTarget(student)} aria-label={`Delete ${student.name}`}><Trash2 size={15}/></button></div></td></tr>)}
      </tbody></table></div>
      {!list.length && <div className="empty-state"><Users size={25}/><strong>No students match these filters.</strong><span>Try a different search or add a student record.</span></div>}
    </section>
    {modal && <StudentForm initial={modal.id ? modal : null} onClose={() => setModal(null)} onSave={save} busy={mutationStatus === 'loading'}/>}
    {deleteTarget && <div className="modal-backdrop"><section className="confirm-modal"><h3>Delete student?</h3><p>Remove <strong>{deleteTarget.name}</strong> ({deleteTarget.id}) from the student directory? Existing attendance records will remain in reports.</p><div className="modal-actions"><button className="secondary-btn" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="danger-btn" onClick={remove}>Delete student</button></div></section></div>}
  </div>;
}
