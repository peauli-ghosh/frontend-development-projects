import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bell, CalendarDays, ChartNoAxesCombined,
  ChevronDown, CircleHelp, CreditCard, Download, Ellipsis, Grid2X2, Home,
  LayoutDashboard, Moon, Plus, Search, Settings, SlidersHorizontal, Sparkles,
  Trash2, Wallet, X, Utensils, Car, ShoppingBag, HeartPulse, GraduationCap,
  Check, LogOut, UserRound, SlidersHorizontal as TuneIcon,
  House, BriefcaseBusiness, Laptop, Plane, Coffee, CircleDollarSign
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'

const STORAGE_KEY = 'moneta-expense-tracker-v1'
const COLORS = ['#ff8a24', '#22c58b', '#e8b46a', '#9a765a', '#d66d48', '#8caa9b', '#bb8bdb']
const categories = ['Food & Dining', 'Transport', 'Shopping', 'Health', 'Education', 'Housing', 'Work', 'Travel', 'Other']
const iconMap = {
  'Food & Dining': Utensils, Transport: Car, Shopping: ShoppingBag, Health: HeartPulse,
  Education: GraduationCap, Housing: House, Work: BriefcaseBusiness, Travel: Plane, Other: Coffee
}
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0)
const dateLabel = d => new Date(d + 'T12:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
const today = new Date().toISOString().slice(0, 10)

const seed = [
  { id: 's1', title: 'Monthly groceries', amount: 2450, type: 'expense', category: 'Food & Dining', date: today, note: 'Weekly essentials' },
  { id: 's2', title: 'Metro recharge', amount: 650, type: 'expense', category: 'Transport', date: today, note: '' },
  { id: 's3', title: 'Freelance payment', amount: 8500, type: 'income', category: 'Work', date: today, note: 'Project payment' },
  { id: 's4', title: 'Online purchase', amount: 1299, type: 'expense', category: 'Shopping', date: new Date(Date.now()-86400000*2).toISOString().slice(0,10), note: '' },
  { id: 's5', title: 'Coffee with friends', amount: 380, type: 'expense', category: 'Food & Dining', date: new Date(Date.now()-86400000*3).toISOString().slice(0,10), note: '' },
  { id: 's6', title: 'Course fee', amount: 1800, type: 'expense', category: 'Education', date: new Date(Date.now()-86400000*5).toISOString().slice(0,10), note: '' },
  { id: 's7', title: 'Part-time salary', amount: 9000, type: 'income', category: 'Work', date: new Date(Date.now()-86400000*8).toISOString().slice(0,10), note: 'Monthly income' },
  { id: 's8', title: 'Cab ride', amount: 420, type: 'expense', category: 'Transport', date: new Date(Date.now()-86400000*10).toISOString().slice(0,10), note: '' }
]

function App() {
  const [transactions, setTransactions] = useState(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : seed } catch { return seed }
  })
  const [period, setPeriod] = useState('This month')
  const [filter, setFilter] = useState('All categories')
  const [typeFilter, setTypeFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', amount: '', type: 'expense', category: 'Food & Dining', date: today, note: '' })
  const [toast, setToast] = useState('')
  const [activeNav, setActiveNav] = useState('Overview')
  const [theme, setTheme] = useState(() => localStorage.getItem('moneta-theme') || 'dark')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [profileName, setProfileName] = useState(() => localStorage.getItem('moneta-profile-name') || 'Ethan Reynolds')
  const [profileEmail, setProfileEmail] = useState(() => localStorage.getItem('moneta-profile-email') || 'ethan.reynolds@example.com')
  const [readNotifications, setReadNotifications] = useState(() => localStorage.getItem('moneta-notifications-read') === 'true')
  const [walletBalance, setWalletBalance] = useState(() => Number(localStorage.getItem('moneta-wallet-balance') || 12850))
  const [walletAmount, setWalletAmount] = useState('500')
  const [cards, setCards] = useState(() => { try { return JSON.parse(localStorage.getItem('moneta-cards')) || [{id:'c1',name:'Everyday Visa',number:'4829',balance:12850,type:'VISA',frozen:false,primary:true},{id:'c2',name:'Shopping Mastercard',number:'1096',balance:5140,type:'Mastercard',frozen:false,primary:false}] } catch { return [] } })
  const [calendarDate, setCalendarDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(today)
  const [preferences, setPreferences] = useState(() => { try { return JSON.parse(localStorage.getItem('moneta-preferences')) || {email:true,push:true,weekly:true,compact:false} } catch { return {email:true,push:true,weekly:true,compact:false} } })
  const [openFaq, setOpenFaq] = useState(0)
  const searchInputRef = useRef(null)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)) }, [transactions])
  useEffect(() => { localStorage.setItem('moneta-theme', theme) }, [theme])
  useEffect(() => { localStorage.setItem('moneta-profile-name', profileName) }, [profileName])
  useEffect(() => { localStorage.setItem('moneta-profile-email', profileEmail) }, [profileEmail])
  useEffect(() => { localStorage.setItem('moneta-notifications-read', String(readNotifications)) }, [readNotifications])
  useEffect(() => { localStorage.setItem('moneta-wallet-balance', String(walletBalance)) }, [walletBalance])
  useEffect(() => { localStorage.setItem('moneta-cards', JSON.stringify(cards)) }, [cards])
  useEffect(() => { localStorage.setItem('moneta-preferences', JSON.stringify(preferences)) }, [preferences])
  useEffect(() => {
    const onShortcut = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchInputRef.current?.focus() } }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) } }, [toast])

  const visibleMonth = period === 'This month'
  const scoped = useMemo(() => transactions.filter(t => !visibleMonth || t.date.slice(0,7) === today.slice(0,7)), [transactions, visibleMonth])
  const income = scoped.filter(t => t.type === 'income').reduce((a,t) => a + Number(t.amount), 0)
  const expenses = scoped.filter(t => t.type === 'expense').reduce((a,t) => a + Number(t.amount), 0)
  const balance = income - expenses
  const filtered = useMemo(() => [...transactions]
    .filter(t => (!visibleMonth || t.date.slice(0,7) === today.slice(0,7)))
    .filter(t => filter === 'All categories' || t.category === filter)
    .filter(t => typeFilter === 'All' || t.type === typeFilter.toLowerCase())
    .filter(t => `${t.title} ${t.category} ${t.note}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => b.date.localeCompare(a.date)), [transactions, filter, typeFilter, query, visibleMonth])

  useEffect(() => {
    if (!query.trim() || filtered.length === 0) return
    const timer = window.setTimeout(() => {
      const row = document.querySelector(`[data-transaction-id="${CSS.escape(String(filtered[0].id))}"]`)
      row?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      row?.classList.add('search-match')
      window.setTimeout(() => row?.classList.remove('search-match'), 1800)
    }, 120)
    return () => window.clearTimeout(timer)
  }, [query, filtered])

  const categoryData = categories.map(name => ({ name, value: scoped.filter(t => t.type === 'expense' && t.category === name).reduce((a,t) => a + Number(t.amount), 0) })).filter(x => x.value > 0)
  const dailyData = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13-i)); const key = d.toISOString().slice(0,10)
    return { day: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }), amount: transactions.filter(t => t.type === 'expense' && t.date === key).reduce((a,t) => a + Number(t.amount), 0) }
  })
  const barData = ['Income','Expense'].map(name => ({ name, amount: name === 'Income' ? income : expenses }))
  const addTransaction = e => {
    e.preventDefault()
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) return
    setTransactions(prev => [{ ...form, id: crypto.randomUUID(), amount: Number(form.amount) }, ...prev])
    setForm({ title: '', amount: '', type: 'expense', category: 'Food & Dining', date: today, note: '' })
    setShowForm(false); setToast('Transaction added successfully')
  }
  const removeTransaction = id => { setTransactions(prev => prev.filter(t => t.id !== id)); setToast('Transaction deleted') }
  const navigateTo = name => { setActiveNav(name); setShowNotifications(false); setShowProfile(false); window.scrollTo({top:0,behavior:'smooth'}) }
  const changeWallet = direction => { const amount = Number(walletAmount); if (!amount || amount <= 0) { setToast('Enter a valid amount'); return } if (direction === 'out' && amount > walletBalance) { setToast('Insufficient demo wallet balance'); return } setWalletBalance(v => direction === 'in' ? v + amount : v - amount); setTransactions(prev => [{id:crypto.randomUUID(),title:direction==='in'?'Wallet top-up':'Wallet transfer',amount,type:direction==='in'?'income':'expense',category:'Other',date:today,note:'Wallet demo action'},...prev]); setToast(direction === 'in' ? `${money(amount)} added to wallet` : `${money(amount)} transfer simulated`) }
  const exportCSV = () => {
    const rows = [['Title','Type','Category','Amount (INR)','Date','Note'], ...filtered.map(t => [t.title,t.type,t.category,t.amount,t.date,t.note])]
    const csv = rows.map(row => row.map(v => `"${String(v ?? '').replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const a = document.createElement('a'); a.href = url; a.download = 'moneta-transactions.csv'; a.click(); URL.revokeObjectURL(url)
    setToast('CSV exported')
  }

  const notifications = transactions.slice(0, 4)
  return <div className={`app-shell ${theme === 'light' ? 'theme-light' : ''} ${preferences.compact ? 'compact-layout' : ''}`}>
    <aside className="sidebar">
      <div className="brand-mark"><div className="brand-symbol"><span></span><span></span><span></span><span></span></div></div>
      <nav className="side-nav">
        {[['Overview',Home],['Transactions',Grid2X2],['Analytics',ChartNoAxesCombined],['Wallet',Wallet],['Cards',CreditCard],['Calendar',CalendarDays]].map(([name,Icon]) =>
          <button key={name} className={`nav-icon ${activeNav===name?'active':''}`} title={name} onClick={() => navigateTo(name)}><Icon size={19}/></button>)}
      </nav>
      <div className="side-bottom"><button className={`nav-icon ${activeNav==='Settings'?'active':''}`} title="Settings" onClick={() => navigateTo('Settings')}><Settings size={19}/></button><button className={`nav-icon ${activeNav==='Help'?'active':''}`} title="Help" onClick={() => navigateTo('Help')}><CircleHelp size={19}/></button></div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="search-wrap"><Search size={18}/><input ref={searchInputRef} aria-label="Search transactions" placeholder="Search transactions..." value={query} onChange={e=>{setQuery(e.target.value);if(e.target.value.trim())setActiveNav('Transactions')}}/>{query && <button className="clear-search" onClick={()=>setQuery('')} title="Clear search"><X size={13}/></button>}<kbd>⌘ K</kbd></div>
        <div className="top-actions"><div className="top-popover-wrap"><button className={`icon-button ${showNotifications?'popover-active':''}`} title="Notifications" aria-label="Notifications" onClick={()=>{setShowNotifications(v=>!v);setShowProfile(false);setReadNotifications(true)}}><Bell size={18}/>{!readNotifications && <i/>}</button>{showNotifications && <div className="top-popover notification-popover"><div className="popover-heading"><b>Notifications</b><button onClick={()=>setReadNotifications(true)}>Mark all read</button></div>{notifications.length ? notifications.map(t=><div className="notification-item" key={t.id}><span className={`notification-dot ${t.type}`}/><div><b>{t.type==='income'?'Income recorded':'Expense recorded'}</b><small>{t.title} · {money(t.amount)}</small><small>{dateLabel(t.date)}</small></div></div>) : <p className="popover-empty">You're all caught up.</p>}<button className="popover-footer" onClick={()=>{setShowNotifications(false);navigateTo('Transactions')}}>View transactions</button></div>}</div><button className="icon-button" title={theme==='dark'?'Switch to light mode':'Switch to dark mode'} aria-label="Toggle appearance" onClick={()=>setTheme(v=>v==='dark'?'light':'dark')}>{theme==='dark'?<Moon size={18}/>:<Sparkles size={18}/>}</button><div className="top-popover-wrap"><button className={`profile ${showProfile?'profile-active':''}`} onClick={()=>{setShowProfile(v=>!v);setShowNotifications(false)}} aria-label="Open profile menu"><div className="avatar">{profileName.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div><div><b>{profileName}</b><small>@{profileName.toLowerCase().replace(/\s+/g,'_')}</small></div><ChevronDown size={15}/></button>{showProfile && <div className="top-popover profile-popover"><div className="profile-popover-head"><div className="avatar large">{profileName.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div><div><b>{profileName}</b><small>{profileEmail}</small></div></div><button onClick={()=>{setShowProfile(false);setShowProfileModal(true)}}><UserRound size={15}/> Profile information</button><button onClick={()=>{setTheme(v=>v==='dark'?'light':'dark');setShowProfile(false)}}><TuneIcon size={15}/> Appearance: {theme==='dark'?'Dark':'Light'}</button><button onClick={()=>{setShowProfile(false);setToast("You are using the local demo profile")}}><LogOut size={15}/> Sign-out preview</button></div>}</div></div>
      </header>

      {activeNav === 'Overview' && <>
      <div className="page-heading"><div><p className="eyebrow">YOUR FINANCIAL OVERVIEW</p><h1>Good afternoon, Ethan <span>✦</span></h1><p className="subheading">Here's what's happening with your money today.</p></div><button className="primary-btn" onClick={()=>setShowForm(true)}><Plus size={17}/> Add transaction</button></div>

      <section className="summary-grid">
        <article className="summary-card balance-card"><div className="card-top"><span>Total balance</span><span className="round-icon"><Wallet size={17}/></span></div><h2>{money(balance)}</h2><div className="card-foot"><span className="trend positive"><ArrowUpRight size={14}/> 8.24%</span><span>vs. last month</span></div><div className="balance-glow"></div></article>
        <article className="summary-card"><div className="card-top"><span>Total income</span><span className="round-icon green"><ArrowDownLeft size={17}/></span></div><h2>{money(income)}</h2><div className="card-foot"><span className="trend positive"><ArrowUpRight size={14}/> 4.12%</span><span>vs. last month</span></div><div className="mini-bars">{[35,48,42,65,52,80,70,92,76,100,86,94].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></article>
        <article className="summary-card"><div className="card-top"><span>Total expenses</span><span className="round-icon orange"><ArrowUpRight size={17}/></span></div><h2>{money(expenses)}</h2><div className="card-foot"><span className="trend negative"><ArrowDownLeft size={14}/> 2.36%</span><span>vs. last month</span></div><div className="mini-bars expense-bars">{[70,52,80,60,90,66,76,58,86,65,78,92].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></article>
        <article className="summary-card"><div className="card-top"><span>Net savings</span><span className="round-icon gold"><Sparkles size={17}/></span></div><h2>{money(Math.max(balance,0))}</h2><div className="card-foot"><span className="trend positive"><ArrowUpRight size={14}/> 12.8%</span><span>of your income</span></div><div className="saving-track"><span style={{width:`${income ? Math.max(0,Math.min(100,balance/income*100)) : 0}%`}}/></div><small className="saving-caption">{income ? Math.max(0,Math.round(balance/income*100)) : 0}% savings rate</small></article>
      </section>

      <section className="content-grid">
        <article className="panel balance-panel">
          <div className="panel-header"><div><h3>Cash flow</h3><p>Track your income and expenses over time</p></div><select value={period} onChange={e=>setPeriod(e.target.value)}><option>This month</option><option>All time</option></select></div>
          <div className="chart-legend"><span><i className="dot orange-dot"/> Income</span><span><i className="dot green-dot"/> Expenses</span><strong>{money(balance)} <small>net</small></strong></div>
          <div className="area-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={dailyData} margin={{top:10,right:8,left:-20,bottom:0}}><defs><linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f17b24" stopOpacity={.3}/><stop offset="100%" stopColor="#f17b24" stopOpacity={0}/></linearGradient><linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#20bd88" stopOpacity={.24}/><stop offset="100%" stopColor="#20bd88" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#30241e" vertical={false}/><XAxis dataKey="day" tick={{fill:'#88796e',fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:'#88796e',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'#241a15',border:'1px solid #493327',borderRadius:12,color:'#fff'}} formatter={v=>money(v)}/><Area type="monotone" dataKey="amount" stroke="#20bd88" strokeWidth={2.5} fill="url(#expenseFill)" name="Daily expenses"/></AreaChart></ResponsiveContainer></div>
          <div className="chart-bottom"><span>Last 14 days</span><span className="chart-insight"><Activity size={14}/> Daily spending trend</span></div>
        </article>

        <article className="panel category-panel">
          <div className="panel-header"><div><h3>Spending by category</h3><p>Where your money goes</p></div><button className="more-btn"><Ellipsis size={20}/></button></div>
          <div className="donut-wrap">{categoryData.length ? <><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={66} outerRadius={91} paddingAngle={4} stroke="none"><>{categoryData.map((entry,i)=><Cell key={entry.name} fill={COLORS[i%COLORS.length]}/>)}</></Pie><Tooltip formatter={v=>money(v)} contentStyle={{background:'#241a15',border:'1px solid #493327',borderRadius:12,color:'#fff'}}/></PieChart></ResponsiveContainer><div className="donut-center"><b>{money(expenses)}</b><small>Total spent</small></div></> : <div className="empty-chart">No expenses yet</div>}</div>
          <div className="category-legend">{categoryData.slice(0,4).map((c,i)=><div key={c.name}><span><i style={{background:COLORS[i%COLORS.length]}}/>{c.name}</span><b>{money(c.value)}</b></div>)}</div>
        </article>

        <article className="panel transactions-panel">
          <div className="panel-header"><div><h3>Recent transactions</h3><p>Your latest financial activity</p></div><button className="text-btn" onClick={()=>navigateTo('Transactions')}>View all <ArrowUpRight size={14}/></button></div>
          <div className="filters"><div className="filter-search"><Search size={15}/><input placeholder="Search..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}><option>All</option><option>Income</option><option>Expense</option></select><button className="export-btn" onClick={exportCSV}><Download size={15}/> CSV</button></div>
          <div className="transaction-list">{filtered.length ? filtered.slice(0, query.trim() || activeNav === 'Transactions' ? filtered.length : 7).map(t=><TransactionRow key={t.id} item={t} onDelete={removeTransaction}/>) : <div className="empty-state"><Search size={24}/><b>No transactions found</b><span>Try adjusting your filters or add a transaction.</span></div>}</div>
          <div className="table-foot"><span>Showing {Math.min(filtered.length, query.trim() || activeNav === 'Transactions' ? filtered.length : 7)} of {filtered.length} transactions</span><button onClick={()=>{setFilter('All categories');setTypeFilter('All');setQuery('')}}>Clear filters</button></div>
        </article>

        <article className="panel insights-panel">
          <div className="panel-header"><div><h3>Income vs. expense</h3><p>A quick monthly comparison</p></div><span className="period-pill">Monthly</span></div>
          <div className="bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData} margin={{top:15,right:8,left:-18,bottom:0}} barSize={46}><CartesianGrid stroke="#30241e" vertical={false}/><XAxis dataKey="name" tick={{fill:'#a7978b',fontSize:12}} axisLine={false} tickLine={false}/><YAxis tick={{fill:'#88796e',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip formatter={v=>money(v)} contentStyle={{background:'#241a15',border:'1px solid #493327',borderRadius:12,color:'#fff'}}/><Bar dataKey="amount" radius={[8,8,0,0]}>{barData.map((d,i)=><Cell key={d.name} fill={i===0?'#20bd88':'#f17b24'}/>)}</Bar></BarChart></ResponsiveContainer></div>
          <div className="bar-summary"><div><i className="dot green-dot"/>Income <b>{money(income)}</b></div><div><i className="dot orange-dot"/>Expenses <b>{money(expenses)}</b></div></div>
          <div className="insight-note"><Sparkles size={15}/><span>{balance >= 0 ? 'You are spending less than you earn. Keep it up!' : 'Your expenses are higher than your income this month.'}</span></div>
        </article>
      </section>
      <footer className="footer"><span>© 2026 Moneta Finance</span><span>Made for mindful money management <span className="heart">♥</span></span></footer>
      </>}
      {activeNav === 'Transactions' && <TransactionsPage transactions={transactions} filtered={filtered} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} typeFilter={typeFilter} setTypeFilter={setTypeFilter} onDelete={removeTransaction} onAdd={()=>setShowForm(true)} onExport={exportCSV} />}
      {activeNav === 'Analytics' && <AnalyticsPage categoryData={categoryData} dailyData={dailyData} barData={barData} income={income} expenses={expenses} balance={balance} />}
      {activeNav === 'Wallet' && <WalletPage balance={walletBalance} amount={walletAmount} setAmount={setWalletAmount} onAdd={()=>changeWallet('in')} onTransfer={()=>changeWallet('out')} transactions={transactions} />}
      {activeNav === 'Cards' && <CardsPage cards={cards} setCards={setCards} onToast={setToast} />}
      {activeNav === 'Calendar' && <CalendarPage date={calendarDate} setDate={setCalendarDate} selectedDate={selectedDate} setSelectedDate={setSelectedDate} transactions={transactions} onAdd={()=>{setForm(f=>({...f,date:selectedDate}));setShowForm(true)}} />}
      {activeNav === 'Settings' && <SettingsPage theme={theme} setTheme={setTheme} preferences={preferences} setPreferences={setPreferences} profileName={profileName} profileEmail={profileEmail} onEditProfile={()=>setShowProfileModal(true)} onToast={setToast} />}
      {activeNav === 'Help' && <HelpPage openFaq={openFaq} setOpenFaq={setOpenFaq} onToast={setToast} />}
    </main>

    {showProfileModal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowProfileModal(false)}}><form className="transaction-modal profile-modal" onSubmit={e=>{e.preventDefault();setShowProfileModal(false);setToast('Profile updated')}}><div className="modal-head"><div><p className="eyebrow">ACCOUNT SETTINGS</p><h2>Profile information</h2></div><button type="button" className="close-btn" onClick={()=>setShowProfileModal(false)}><X size={19}/></button></div><label>Display name<input required value={profileName} onChange={e=>setProfileName(e.target.value)}/></label><label>Email address<input required type="email" value={profileEmail} onChange={e=>setProfileEmail(e.target.value)}/></label><div className="profile-detail-note">This is a local demo profile. No account or server connection is required.</div><div className="modal-actions"><button type="button" className="cancel-btn" onClick={()=>setShowProfileModal(false)}>Cancel</button><button className="primary-btn" type="submit">Save profile</button></div></form></div>}
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="transaction-modal" onSubmit={addTransaction}>
      <div className="modal-head"><div><p className="eyebrow">NEW ENTRY</p><h2>Add transaction</h2></div><button type="button" className="close-btn" onClick={()=>setShowForm(false)}><X size={19}/></button></div>
      <div className="type-toggle"><button type="button" className={form.type==='expense'?'selected expense-selected':''} onClick={()=>setForm({...form,type:'expense'})}><ArrowUpRight size={16}/> Expense</button><button type="button" className={form.type==='income'?'selected income-selected':''} onClick={()=>setForm({...form,type:'income'})}><ArrowDownLeft size={16}/> Income</button></div>
      <label>Transaction name<input required autoFocus placeholder="e.g. Grocery shopping" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
      <label>Amount (₹)<input required type="number" min="1" step="0.01" placeholder="0.00" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
      <div className="form-row"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Date<input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label></div>
      <label>Note <span className="optional">(optional)</span><textarea rows="2" placeholder="Add a short note..." value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/></label>
      <div className="modal-actions"><button type="button" className="cancel-btn" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save transaction</button></div>
    </form></div>}
    {toast && <div className="toast"><span>✓</span>{toast}</div>}
  </div>
}


function PageTitle({eyebrow='MONETA FINANCE',title,subtitle,action}) { return <div className="page-heading route-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="subheading">{subtitle}</p></div>{action}</div> }
function TransactionsPage({transactions,filtered,query,setQuery,filter,setFilter,typeFilter,setTypeFilter,onDelete,onAdd,onExport}) {
  return <><PageTitle eyebrow="ACTIVITY CENTER" title="Transactions" subtitle="Review, search and manage every money movement." action={<button className="primary-btn" onClick={onAdd}><Plus size={16}/> Add transaction</button>}/><div className="route-stats"><MiniStat label="All transactions" value={transactions.length}/><MiniStat label="Income entries" value={transactions.filter(t=>t.type==='income').length}/><MiniStat label="Expense entries" value={transactions.filter(t=>t.type==='expense').length}/></div><section className="panel route-panel"><div className="panel-header"><div><h3>All transactions</h3><p>Search by title, note or category and narrow your list</p></div><button className="export-btn" onClick={onExport}><Download size={15}/> Export CSV</button></div><div className="filters"><div className="filter-search"><Search size={15}/><input placeholder="Search transactions..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}><option>All</option><option>Income</option><option>Expense</option></select></div><div className="transaction-list">{filtered.length?filtered.map(t=><TransactionRow key={t.id} item={t} onDelete={onDelete}/>):<div className="empty-state"><Search size={24}/><b>No matching transactions</b><span>Change your search or filters to see more results.</span></div>}</div><div className="table-foot"><span>{filtered.length} result(s)</span><button onClick={()=>{setQuery('');setFilter('All categories');setTypeFilter('All')}}>Reset filters</button></div></section></>
}
function MiniStat({label,value}) { return <div className="summary-card mini-stat"><span className="card-top">{label}</span><h2>{value}</h2></div> }
function AnalyticsPage({categoryData,dailyData,barData,income,expenses,balance}) { return <><PageTitle eyebrow="INSIGHTS & REPORTS" title="Analytics" subtitle="Understand your spending patterns and cash flow."/><div className="route-stats"><MiniStat label="Income" value={money(income)}/><MiniStat label="Expenses" value={money(expenses)}/><MiniStat label="Net cash flow" value={money(balance)}/></div><div className="content-grid analytics-route"><article className="panel"><div className="panel-header"><div><h3>Daily expense trend</h3><p>Spending activity over the last 14 days</p></div></div><div className="area-chart tall-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={dailyData}><CartesianGrid stroke="#30241e" vertical={false}/><XAxis dataKey="day" tick={{fill:'#88796e',fontSize:10}}/><YAxis tick={{fill:'#88796e',fontSize:10}}/><Tooltip formatter={v=>money(v)}/><Line type="monotone" dataKey="amount" stroke="#20bd88" strokeWidth={3} dot={{r:3,fill:'#20bd88'}}/></LineChart></ResponsiveContainer></div></article><article className="panel"><div className="panel-header"><div><h3>Spending by category</h3><p>Expense distribution</p></div></div><div className="donut-wrap tall-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={68} outerRadius={100} paddingAngle={4}>{categoryData.map((d,i)=><Cell key={d.name} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer><div className="donut-center"><b>{money(expenses)}</b><small>Total expenses</small></div></div><div className="category-legend">{categoryData.map((c,i)=><div key={c.name}><span><i style={{background:COLORS[i%COLORS.length]}}/>{c.name}</span><b>{money(c.value)}</b></div>)}</div></article><article className="panel full-span"><div className="panel-header"><div><h3>Income vs. expenses</h3><p>Compare money received with money spent</p></div></div><div className="bar-chart tall-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData}><CartesianGrid stroke="#30241e" vertical={false}/><XAxis dataKey="name" tick={{fill:'#a7978b'}}/><YAxis tick={{fill:'#88796e'}}/><Tooltip formatter={v=>money(v)}/><Bar dataKey="amount" radius={[8,8,0,0]}>{barData.map((d,i)=><Cell key={d.name} fill={i===0?'#20bd88':'#f17b24'}/>)}</Bar></BarChart></ResponsiveContainer></div></article></div></> }
function WalletPage({balance,amount,setAmount,onAdd,onTransfer,transactions}) { return <><PageTitle eyebrow="YOUR MONEY" title="Wallet" subtitle="Manage your available demo balance and review recent activity."/><div className="wallet-hero"><div><span>AVAILABLE WALLET BALANCE</span><h2>{money(balance)}</h2><small>Demo wallet · Stored in this browser</small></div><Wallet size={44}/></div><div className="wallet-actions panel"><div><h3>Quick wallet actions</h3><p className="sub">These actions simulate adding funds or making a transfer. No real money moves.</p></div><div className="wallet-action-row"><label>Amount (₹)<input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)}/></label><button className="primary-btn" onClick={onAdd}><ArrowDownLeft size={16}/> Add funds</button><button className="secondary-action" onClick={onTransfer}><ArrowUpRight size={16}/> Transfer</button></div></div><section className="panel route-panel"><div className="panel-header"><div><h3>Wallet activity</h3><p>Recent income and expense records</p></div></div>{transactions.slice(0,6).map(t=><TransactionRow key={t.id} item={t} />)}</section></> }
function CardsPage({cards,setCards,onToast}) { const addCard=()=>{const id=crypto.randomUUID();setCards(v=>[...v,{id,name:`Virtual card ${v.length+1}`,number:String(Math.floor(1000+Math.random()*8999)),balance:0,type:'VISA',frozen:false,primary:false}]);onToast('New demo card created')};return <><PageTitle eyebrow="PAYMENT METHODS" title="My cards" subtitle="Manage your saved demo cards and card preferences." action={<button className="primary-btn" onClick={addCard}><Plus size={16}/> Add new card</button>}/><div className="cards-grid">{cards.map((c,i)=><article className={`bank-card ${i===0?'card-orange':''} ${c.frozen?'card-frozen':''}`} key={c.id}><div className="bank-card-top"><b>{c.type}</b><span>{c.frozen?'FROZEN':c.primary?'PRIMARY':'PERSONAL'}</span></div><div className="chip">▦</div><div className="card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;{c.number}</div><div className="bank-card-bottom"><div><small>CARD HOLDER</small><b>ETHAN REYNOLDS</b></div><div><small>AVAILABLE BALANCE</small><b>{money(c.balance)}</b></div></div><div className="card-controls"><button onClick={()=>setCards(v=>v.map(x=>x.id===c.id?{...x,frozen:!x.frozen}:x))}>{c.frozen?'Unfreeze':'Freeze'} card</button><button onClick={()=>{setCards(v=>v.map(x=>({...x,primary:x.id===c.id})));onToast('Primary card updated')}}>{c.primary?'Primary card':'Set as primary'}</button><button onClick={()=>{setCards(v=>v.filter(x=>x.id!==c.id));onToast('Card removed')}}>Remove</button></div></article>)}</div><div className="panel card-security"><CreditCard size={20}/><div><b>Demo card controls</b><p>Freeze, unfreeze, set a primary card or add a virtual card. These are local frontend simulations only.</p></div></div></> }
function CalendarPage({date,setDate,selectedDate,setSelectedDate,transactions,onAdd}) { const year=date.getFullYear(),month=date.getMonth(),first=new Date(year,month,1),offset=first.getDay(),days=new Date(year,month+1,0).getDate(),monthName=date.toLocaleDateString('en-IN',{month:'long',year:'numeric'});const byDate=transactions.filter(t=>t.date===selectedDate);return <><PageTitle eyebrow="PLAN & REVIEW" title="Calendar" subtitle="Explore your financial activity by date." action={<button className="primary-btn" onClick={onAdd}><Plus size={16}/> Add for selected date</button>}/><div className="calendar-layout"><section className="panel calendar-panel"><div className="calendar-head"><button className="secondary-action" onClick={()=>setDate(new Date(year,month-1,1))}>‹</button><h3>{monthName}</h3><button className="secondary-action" onClick={()=>setDate(new Date(year,month+1,1))}>›</button></div><div className="calendar-grid">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><b className="weekday" key={d}>{d}</b>)}{Array.from({length:offset},(_,i)=><span key={'blank'+i}/>)}{Array.from({length:days},(_,i)=>{const d=i+1,key=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,items=transactions.filter(t=>t.date===key);return <button key={key} className={`calendar-day ${selectedDate===key?'selected-day':''} ${items.length?'has-events':''}`} onClick={()=>setSelectedDate(key)}>{d}{items.length>0&&<i/>}</button>})}</div><p className="hint">Dots indicate dates with saved transactions.</p></section><section className="panel selected-day-panel"><p className="eyebrow">SELECTED DATE</p><h3>{new Date(selectedDate+'T12:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h3><p className="sub">{byDate.length} transaction(s) recorded</p>{byDate.length?byDate.map(t=><TransactionRow key={t.id} item={t} />):<div className="empty-state">No activity on this date yet.</div>}<button className="primary-btn" onClick={onAdd}><Plus size={15}/> Add transaction</button></section></div></> }
function SettingsPage({theme,setTheme,preferences,setPreferences,profileName,profileEmail,onEditProfile,onToast}) { const toggle=(key)=>setPreferences(v=>({...v,[key]:!v[key]}));return <><PageTitle eyebrow="PREFERENCES" title="Settings" subtitle="Customize your Moneta demo experience."/><div className="settings-layout"><section className="panel"><h3>Appearance</h3><p className="sub">Choose the dashboard colour theme.</p><div className="setting-row"><div><b>Dark mode</b><small>Use the original charcoal and orange theme.</small></div><button className={`switch ${theme==='dark'?'on':''}`} onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle dark mode"><i/></button></div><div className="setting-row"><div><b>Compact layout</b><small>Reduce spacing in dashboard cards.</small></div><button className={`switch ${preferences.compact?'on':''}`} onClick={()=>toggle('compact')}><i/></button></div></section><section className="panel"><h3>Notifications</h3><p className="sub">Control which demo notifications are enabled.</p>{[['email','Email notifications','Show email-style activity updates'],['push','Push notifications','Show in-app notification indicators'],['weekly','Weekly summary','Enable a weekly spending summary preview']].map(([k,l,d])=><div className="setting-row" key={k}><div><b>{l}</b><small>{d}</small></div><button className={`switch ${preferences[k]?'on':''}`} onClick={()=>toggle(k)}><i/></button></div>)}</section><section className="panel"><h3>Profile</h3><p className="sub">Your local demo account details.</p><div className="profile-settings"><div className="avatar large">{profileName.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div><div><b>{profileName}</b><small>{profileEmail}</small></div><button className="secondary-action" onClick={onEditProfile}>Edit profile</button></div></section><section className="panel"><h3>Data & privacy</h3><p className="sub">Your information stays in this browser's local storage.</p><button className="secondary-action" onClick={()=>onToast('Your demo data is saved locally in this browser.')}>View storage information</button></section></div></> }
function HelpPage({openFaq,setOpenFaq,onToast}) { const faqs=[['How is my data saved?','Transactions, profile preferences, cards and theme settings are stored in this browser using localStorage.'],['Can I use real bank cards?','No. Cards and wallet actions are frontend demonstrations. They are not connected to a bank or payment network.'],['How do I export my transactions?','Open Transactions and select Export CSV. Your current filters and search are applied to the exported file.'],['How do I change the theme?','Use the moon icon in the top bar or open Settings → Appearance.'],['Can I reset the sample data?','You can delete sample transactions from the Transactions page. Clearing this website’s local storage resets all local demo data.']];return <><PageTitle eyebrow="SUPPORT CENTER" title="Help & support" subtitle="Quick answers to common questions about this demo."/><div className="help-grid"><section className="panel"><h3>Frequently asked questions</h3><p className="sub">Select a question to see the answer.</p>{faqs.map(([q,a],i)=><div className="faq" key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><b>{q}</b><span>{openFaq===i?'−':'+'}</span></button>{openFaq===i&&<p>{a}</p>}</div>)}</section><section className="panel support-card"><div className="support-icon"><CircleHelp size={25}/></div><h3>Need a hand?</h3><p className="sub">This is a self-contained course assignment demo. You can explore every section without creating an account.</p><button className="primary-btn" onClick={()=>onToast('Support preview: all demo features are available locally.')}>Contact demo support</button></section></div></> }

function TransactionRow({ item, onDelete }) {
  const Icon = iconMap[item.category] || CircleDollarSign
  return <div className="transaction-row" data-transaction-id={item.id}><div className={`transaction-icon ${item.type}`}><Icon size={18}/></div><div className="transaction-info"><b>{item.title}</b><span>{item.category} <i>·</i> {dateLabel(item.date)}</span></div><div className={`transaction-amount ${item.type}`}>{item.type==='income'?'+':'−'}{money(item.amount)}</div>{onDelete && <button className="delete-btn" title="Delete transaction" onClick={()=>onDelete(item.id)}><Trash2 size={15}/></button>}</div>
}

export default App
