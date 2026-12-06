import { Chip } from '@mui/material';

const styles = {
  Completed: { color: '#43d69a', background: 'rgba(67,214,154,.11)', border: 'rgba(67,214,154,.2)' },
  Processing: { color: '#e9a64a', background: 'rgba(233,166,74,.11)', border: 'rgba(233,166,74,.2)' },
  Pending: { color: '#8eb7ff', background: 'rgba(142,183,255,.11)', border: 'rgba(142,183,255,.2)' },
  Cancelled: { color: '#e47777', background: 'rgba(228,119,119,.11)', border: 'rgba(228,119,119,.2)' }
};

export default function StatusChip({ status }) {
  const style = styles[status] || styles.Pending;
  return <Chip size="small" label={status} sx={{
    height: 25, fontSize: 11, fontWeight: 600, color: style.color,
    backgroundColor: style.background, border: `1px solid ${style.border}`,
    '& .MuiChip-label': { px: 1.1 }
  }} />;
}
