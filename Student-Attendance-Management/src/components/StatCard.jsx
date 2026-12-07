export default function StatCard({ label, value, detail, icon: Icon, tone }) {
  return <article className={`stat-card ${tone}`}><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div><strong>{value}</strong><small>{detail}</small></article>;
}
