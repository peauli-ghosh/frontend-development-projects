import { Menu, Bell, CalendarDays } from 'lucide-react';

export default function Topbar({ title, setMobileOpen }) {
  return <header className="topbar">
    <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
    <div><span className="top-eyebrow">FACULTY WORKSPACE</span><h1>{title}</h1></div>
    <div className="top-actions"><div className="today-chip"><CalendarDays size={14}/>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })}</div><div className="online-pill"><i/> System online</div><div className="top-avatar">PG</div></div>
  </header>;
}
