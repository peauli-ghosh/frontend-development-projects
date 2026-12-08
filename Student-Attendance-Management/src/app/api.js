const API = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });
  if (!response.ok) throw new Error(`${options.method || 'GET'} ${path} failed (${response.status}). Check that JSON Server is running on port 3001.`);
  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getStudents: () => request('/students'),
  addStudent: student => request('/students', { method: 'POST', body: JSON.stringify(student) }),
  updateStudent: student => request(`/students/${encodeURIComponent(student.id)}`, { method: 'PUT', body: JSON.stringify(student) }),
  deleteStudent: id => request(`/students/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getAttendance: () => request('/attendance'),
  createAttendance: record => request('/attendance', { method: 'POST', body: JSON.stringify(record) }),
  updateAttendance: record => request(`/attendance/${encodeURIComponent(record.id)}`, { method: 'PUT', body: JSON.stringify(record) })
};
