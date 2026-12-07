import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { id: '', name: '', department: 'Computer Science', semester: '5', section: 'A', email: '' };
export default function StudentForm({ initial, onClose, onSave, busy }) {
  const [form, setForm] = useState(initial || empty);
  const [error, setError] = useState('');
  useEffect(() => setForm(initial || empty), [initial]);
  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = event => {
    event.preventDefault();
    if (!form.id.trim() || !form.name.trim() || !form.email.trim()) return setError('Student ID, name and email are required.');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email address.');
    setError('');
    onSave({ ...form, id: form.id.trim().toUpperCase(), name: form.name.trim(), email: form.email.trim() });
  };
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="student-modal"><div className="modal-head"><div><span className="eyebrow">{initial ? 'UPDATE RECORD' : 'NEW RECORD'}</span><h2>{initial ? 'Edit student' : 'Add a student'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={18}/></button></div><form onSubmit={submit}>
    <div className="form-grid"><label>Student ID<input name="id" value={form.id} onChange={change} disabled={Boolean(initial)} placeholder="TIU-2413"/></label><label>Full name<input name="name" value={form.name} onChange={change} placeholder="Student name"/></label><label>Department<select name="department" value={form.department} onChange={change}><option>Computer Science</option><option>Information Technology</option><option>Electronics</option><option>Business Administration</option></select></label><label>Semester<select name="semester" value={form.semester} onChange={change}>{['1','2','3','4','5','6','7','8'].map(n => <option key={n} value={n}>{n}</option>)}</select></label><label>Section<select name="section" value={form.section} onChange={change}>{['A','B','C','D'].map(n => <option key={n}>{n}</option>)}</select></label><label>Email<input type="email" name="email" value={form.email} onChange={change} placeholder="student@example.com"/></label></div>
    {error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn" disabled={busy}>{busy ? 'Saving...' : initial ? 'Save changes' : 'Add student'}</button></div>
  </form></section></div>;
}
