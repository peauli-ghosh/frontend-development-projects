import { LayoutDashboard, Users, ClipboardCheck, ChartNoAxesCombined, GraduationCap, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

const links = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'attendance', label: 'Mark attendance', icon: ClipboardCheck },
  { id: 'reports', label: 'Reports', icon: ChartNoAxesCombined }
];

export default function Sidebar({ page, setPage, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  return <>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)}/>}
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand-row"><div className="brand-mark"><GraduationCap size={20}/></div>{!collapsed && <div><strong>attendly<span>.</span></strong><small>ACADEMIC PORTAL</small></div>}<button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}</button></div>
      <div className="nav-label">{!collapsed && 'WORKSPACE'}</div>
      <nav>{links.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => { setPage(id); setMobileOpen(false); }} title={collapsed ? label : undefined}><Icon size={18}/>{!collapsed && <span>{label}</span>}{page === id && !collapsed && <i/>}</button>)}</nav>
      {!collapsed && <div className="sidebar-note"><div className="note-icon"><GraduationCap size={17}/></div><strong>Make every class count.</strong><p>Keep your records clear and up to date.</p></div>}
      <div className="sidebar-profile"><div className="avatar">PG</div>{!collapsed && <div><strong>Peauli Ghosh</strong><small>Faculty administrator</small></div>}</div>
    </aside>
  </>;
}
