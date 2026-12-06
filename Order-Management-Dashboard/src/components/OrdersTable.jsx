import { Avatar, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import StatusChip from './StatusChip';
import { currency } from '../utils/dashboard';

export default function OrdersTable({ orders }) {
  return (
    <Paper className="panel orders-panel" elevation={0}>
      <Box className="panel-heading">
        <Box>
          <Typography className="panel-title">Recent orders</Typography>
          <Typography className="panel-subtitle">Latest transactions across your store</Typography>
        </Box>
        <Typography className="table-count">{orders.length} orders</Typography>
      </Box>
      {orders.length === 0 ? <div className="table-empty">No orders match the selected filters.</div> : (
        <TableContainer>
          <Table size="small" aria-label="Recent orders">
            <TableHead><TableRow>
              <TableCell>Order</TableCell><TableCell id="customers-section">Customer</TableCell><TableCell>Product</TableCell>
              <TableCell>Date</TableCell><TableCell align="right">Amount</TableCell><TableCell>Status</TableCell>
            </TableRow></TableHead>
            <TableBody>
              {orders.slice(0, 8).map(order => <TableRow key={order.id} hover>
                <TableCell><span className="order-id">{order.id}</span></TableCell>
                <TableCell><Box className="customer-cell"><Avatar className="customer-avatar">{order.initials}</Avatar><Box><span className="customer-name">{order.customer}</span><span className="customer-email">{order.email}</span></Box></Box></TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{new Date(`${order.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</TableCell>
                <TableCell align="right"><strong className="amount-cell">{currency(order.amount)}</strong></TableCell>
                <TableCell><StatusChip status={order.status}/></TableCell>
              </TableRow>)}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
