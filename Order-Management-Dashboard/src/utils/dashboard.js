export const currency = value => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0
}).format(value);

export function getPreviousRange(range) {
  const days = range === '7 days' ? 7 : range === '30 days' ? 30 : 90;
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const start = new Date(end);
  start.setDate(start.getDate() - days + 1);
  start.setHours(0, 0, 0, 0);
  return { start, end };
}

export function filterOrders(orders, { range, category, status }) {
  const { start, end } = getPreviousRange(range);
  return orders.filter(order => {
    const date = new Date(`${order.date}T12:00:00`);
    return date >= start && date <= end
      && (category === 'All categories' || order.category === category)
      && (status === 'All statuses' || order.status === status);
  });
}

export function buildTrend(orders, range) {
  const days = range === '7 days' ? 7 : range === '30 days' ? 30 : 90;
  const points = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = date.toISOString().slice(0, 10);
    const dayOrders = orders.filter(order => order.date === key && order.status !== 'Cancelled');
    points.push({
      date: key,
      label: range === '7 days'
        ? date.toLocaleDateString('en-US', { weekday: 'short' })
        : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: dayOrders.reduce((sum, order) => sum + order.amount, 0),
      sales: dayOrders.length
    });
  }
  return points;
}

export function summarize(orders) {
  const active = orders.filter(order => order.status !== 'Cancelled');
  const revenue = active.reduce((sum, order) => sum + order.amount, 0);
  const uniqueCustomers = new Set(active.map(order => order.email)).size;
  return {
    revenue,
    sales: active.length,
    orders: orders.length,
    customers: uniqueCustomers,
    completed: orders.filter(order => order.status === 'Completed').length
  };
}
