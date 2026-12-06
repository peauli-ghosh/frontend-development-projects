import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectOrders } from '../features/orders/ordersSlice';

export default function OrdersPage() {
  const orders = useSelector(selectOrders);
  return <main className="inner-page"><div className="page-heading"><span className="eyebrow">YOUR PURCHASES</span><h1>Order history</h1></div>
    {orders.length === 0 ? <div className="state-panel"><h3>No orders yet.</h3><p>Your confirmed purchases will appear here.</p><Link to="/" className="gold-button">Explore the collection</Link></div> : <div className="history-list">{orders.map(order => <article className="history-card" key={order.id}><div><span className="eyebrow">{order.id}</span><h3>{new Date(order.placedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h3><p>{order.items.reduce((sum, item) => sum + item.quantity, 0)} pieces · {order.address.city}</p></div><div><span className="order-status">{order.status}</span><strong>${order.total.toFixed(2)}</strong></div></article>)}</div>}
  </main>;
}
