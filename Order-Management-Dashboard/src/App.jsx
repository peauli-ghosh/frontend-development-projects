import { useMemo, useState } from 'react';
import {
  Avatar, Box, FormControl, MenuItem, Select, Typography, useMediaQuery
} from '@mui/material';
import {
  LayoutDashboard, ShoppingBag, Users, ChartNoAxesCombined,
  Bell, ChevronDown, CalendarDays, CircleDollarSign, ReceiptText,
  UserRound, TrendingUp, Menu as MenuIcon, PanelLeftClose,
  PanelLeftOpen, Sun, Moon
} from 'lucide-react';
import { orders } from './data/orders';
import { buildTrend, currency, filterOrders, summarize } from './utils/dashboard';
import MetricCard from './components/MetricCard';
import TrendChart from './components/TrendChart';
import StatusChart from './components/StatusChart';
import OrdersTable from './components/OrdersTable';

const categories = ['All categories', ...new Set(orders.map(order => order.category))];
const statuses = ['All statuses', 'Completed', 'Processing', 'Pending', 'Cancelled'];

function FilterSelect({ label, value, onChange, options }) {
  return <label className="filter-control">
    <span>{label}</span>
    <FormControl size="small" fullWidth>
      <Select value={value} onChange={event => onChange(event.target.value)} displayEmpty>
        {options.map(option => <MenuItem key={option} value={option}>{option}</MenuItem>)}
      </Select>
    </FormControl>
  </label>;
}

export default function App({ themeMode, onToggleTheme }) {
  const [range, setRange] = useState('30 days');
  const [category, setCategory] = useState('All categories');
  const [status, setStatus] = useState('All statuses');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState('Overview');
  const isMobile = useMediaQuery('(max-width: 760px)');

  const filteredOrders = useMemo(() => filterOrders(orders, { range, category, status }), [range, category, status]);
  const metrics = useMemo(() => summarize(filteredOrders), [filteredOrders]);
  const trend = useMemo(() => buildTrend(filteredOrders, range), [filteredOrders, range]);
  const statusCounts = useMemo(() => Object.fromEntries(statuses.slice(1).map(item => [item, filteredOrders.filter(order => order.status === item).length])), [filteredOrders]);

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard, target: 'overview-section' },
    { label: 'Orders', icon: ShoppingBag, target: 'orders-section' },
    { label: 'Customers', icon: Users, target: 'customers-section' },
    { label: 'Analytics', icon: ChartNoAxesCombined, target: 'analytics-section' }
  ];

  const navigate = (item) => {
    setActiveNav(item.label);
    setMobileNavOpen(false);
    document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <div className={`dashboard-shell ${themeMode === 'light' ? 'theme-light' : ''} ${sidebarCollapsed && !isMobile ? 'sidebar-collapsed' : ''}`}>
    {isMobile && mobileNavOpen && <button className="mobile-scrim" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation"/>}
    <aside className={`sidebar ${isMobile && mobileNavOpen ? 'sidebar-open' : ''} ${sidebarCollapsed && !isMobile ? 'sidebar-mini' : ''}`}>
      <div className="brand-lockup">
        <div className="brand-mark">17</div>
        <div className="brand-copy"><strong>SevenTeen®</strong><span>Commerce Panel</span></div>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Dashboard navigation">
        {navItems.map(item => <button
          type="button"
          key={item.label}
          title={sidebarCollapsed && !isMobile ? item.label : undefined}
          aria-current={activeNav === item.label ? 'page' : undefined}
          onClick={() => navigate(item)}
          className={`nav-item ${activeNav === item.label ? 'nav-active' : ''}`}
        >
          <item.icon size={18}/><span>{item.label}</span>
          {activeNav === item.label && <i className="nav-indicator"/>}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <div className="note-orbit"><TrendingUp size={18}/></div>
          <strong>Your store is growing</strong>
          <span>Keep an eye on today's performance.</span>
        </div>
        <div className="profile-row">
          <Avatar className="profile-avatar">PG</Avatar>
          <div className="profile-copy"><strong>Peauli Ghosh</strong><span>Store administrator</span></div>
          <ChevronDown size={15} className="profile-chevron"/>
        </div>
      </div>
    </aside>

    <main className="main-content">
      <header className="top-header">
        <div className="header-left">
          {isMobile
            ? <button className="control-button mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><MenuIcon size={19}/></button>
            : <button className="control-button sidebar-toggle" onClick={() => setSidebarCollapsed(value => !value)} aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
                {sidebarCollapsed ? <PanelLeftOpen size={19}/> : <PanelLeftClose size={19}/>}
              </button>}
          <div><Typography className="breadcrumb">Workspace <span>/</span> {activeNav}</Typography><h1>{activeNav === 'Overview' ? 'Dashboard' : activeNav}</h1></div>
        </div>
        <div className="header-right">
          <div className="today-pill"><span className="online-dot"/> Store is live</div>
          <button className="control-button theme-toggle" onClick={onToggleTheme} aria-label={themeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={themeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {themeMode === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <Avatar className="header-avatar">PG</Avatar>
        </div>
      </header>

      <section className="welcome-row" id="overview-section">
        <div><h2>Overview</h2><p>Track and learn about your store performance.</p></div>
        <div className="date-label"><CalendarDays size={15}/><span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></div>
      </section>

      <section className="filter-bar" aria-label="Dashboard filters">
        <div className="filter-intro"><span className="filter-symbol"><CalendarDays size={16}/></span><div><strong>Filter data</strong><small>Refine your overview</small></div></div>
        <div className="filter-fields">
          <FilterSelect label="Date range" value={range} onChange={setRange} options={['7 days', '30 days', '90 days']}/>
          <FilterSelect label="Category" value={category} onChange={setCategory} options={categories}/>
          <FilterSelect label="Status" value={status} onChange={setStatus} options={statuses}/>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard label="Revenue" value={currency(metrics.revenue)} change="+12.8%" note="vs. previous period" icon={CircleDollarSign} tone="green"/>
        <MetricCard label="Sales" value={metrics.sales.toLocaleString()} change="+8.2%" note="successful orders" icon={TrendingUp} tone="amber"/>
        <MetricCard label="Orders" value={metrics.orders.toLocaleString()} change="+5.4%" note="in selected period" icon={ReceiptText} tone="blue"/>
        <MetricCard label="Customers" value={metrics.customers.toLocaleString()} change="+3.1%" note="unique buyers" icon={UserRound} tone="violet"/>
      </section>

      <section className="charts-grid" id="analytics-section">
        <TrendChart data={trend}/>
        <StatusChart data={statusCounts} total={metrics.orders}/>
      </section>

      <div id="orders-section"><OrdersTable orders={filteredOrders} /></div>
      <footer className="dashboard-footer"><span>SEVENTEEN COMMERCE</span><span>Order analytics · Sample dataset</span></footer>
    </main>
  </div>;
}
