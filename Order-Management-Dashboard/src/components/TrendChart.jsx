import { Box, Paper, Typography } from '@mui/material';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from 'recharts';
import { currency } from '../utils/dashboard';

const compact = value => value >= 1000 ? `$${(value / 1000).toFixed(1)}k` : `$${value}`;

export default function TrendChart({ data }) {
  return (
    <Paper className="panel chart-panel" elevation={0}>
      <Box className="panel-heading">
        <Box>
          <Typography className="panel-title">Revenue & sales trend</Typography>
          <Typography className="panel-subtitle">Daily performance for the selected period</Typography>
        </Box>
        <span className="chart-legend-dot">Live view</span>
      </Box>
      <Box className="trend-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 12, right: 8, left: -14, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#43d69a" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#43d69a" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e9a64a" stopOpacity={0.16}/>
                <stop offset="95%" stopColor="#e9a64a" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,.07)" strokeDasharray="4 5" vertical={false}/>
            <XAxis dataKey="label" tick={{ fill: '#7f8983', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={22}/>
            <YAxis yAxisId="revenue" tickFormatter={compact} tick={{ fill: '#7f8983', fontSize: 10 }} axisLine={false} tickLine={false}/>
            <YAxis yAxisId="sales" orientation="right" hide domain={[0, 'auto']}/>
            <Tooltip
              contentStyle={{ background: '#171c19', border: '1px solid #303832', borderRadius: 10, color: '#f1f3ef' }}
              labelStyle={{ color: '#aab4ad', marginBottom: 5 }}
              formatter={(value, name) => [name === 'Revenue' ? currency(value) : value, name]}
            />
            <Legend wrapperStyle={{ fontSize: 11, color: '#aab4ad', paddingTop: 8 }} />
            <Area yAxisId="revenue" type="monotone" dataKey="revenue" name="Revenue" stroke="#43d69a" strokeWidth={2.5} fill="url(#revenueFill)" activeDot={{ r: 4, strokeWidth: 0 }}/>
            <Area yAxisId="sales" type="monotone" dataKey="sales" name="Sales" stroke="#e9a64a" strokeWidth={2} fill="url(#salesFill)" activeDot={{ r: 4, strokeWidth: 0 }}/>
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
