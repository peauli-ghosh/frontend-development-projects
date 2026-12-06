import { Box, Paper, Typography } from '@mui/material';

export default function MetricCard({ label, value, change, icon: Icon, tone, note }) {
  return (
    <Paper className="metric-card" elevation={0}>
      <Box className="metric-top">
        <Typography className="metric-label">{label}</Typography>
        <Box className={`metric-icon ${tone}`}><Icon fontSize="small" /></Box>
      </Box>
      <Typography className="metric-value">{value}</Typography>
      <Box className="metric-foot">
        <span className="metric-change">{change}</span>
        <Typography component="span" className="metric-note">{note}</Typography>
      </Box>
    </Paper>
  );
}
