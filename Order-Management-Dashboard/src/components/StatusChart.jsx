import { Box, Paper, Typography } from '@mui/material';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const COLORS = {
  Completed: '#43d69a',
  Processing: '#e9a64a',
  Pending: '#8eb7ff',
  Cancelled: '#e47777'
};

export default function StatusChart({ data, total }) {
  const chartData = ['Completed', 'Processing', 'Pending', 'Cancelled'].map(name => ({
    name, value: data[name] || 0
  }));
  return (
    <Paper className="panel status-panel" elevation={0}>
      <Box className="panel-heading">
        <Box>
          <Typography className="panel-title">Order status</Typography>
          <Typography className="panel-subtitle">Breakdown by current status</Typography>
        </Box>
      </Box>
      {total === 0 ? <div className="chart-empty">No orders match these filters.</div> : <>
        <Box className="donut-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="88%" paddingAngle={3} stroke="none">
                {chartData.map(entry => <Cell key={entry.name} fill={COLORS[entry.name]}/>)}
              </Pie>
              <Tooltip contentStyle={{ background: '#171c19', border: '1px solid #303832', borderRadius: 10, color: '#f1f3ef' }}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center"><strong>{total}</strong><span>Total orders</span></div>
        </Box>
        <div className="status-legend">
          {chartData.map(item => <div className="status-legend-row" key={item.name}>
            <span className="status-dot" style={{ background: COLORS[item.name] }}/>
            <span>{item.name}</span><strong>{item.value}</strong>
          </div>)}
        </div>
      </>}
    </Paper>
  );
}
