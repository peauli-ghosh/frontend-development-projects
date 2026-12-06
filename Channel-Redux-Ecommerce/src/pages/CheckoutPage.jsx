import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { selectCartItems, selectCartSubtotal, selectCartDiscount, selectCartTax, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import { submitOrder } from '../features/orders/ordersSlice';
import { selectCurrentUser } from '../features/auth/authSlice';

const money = value => `$${value.toFixed(2)}`;

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const user = useSelector(selectCurrentUser);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const { status, error, latestOrder } = useSelector(state => state.orders);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [validation, setValidation] = useState('');

  if (latestOrder) return <main className="inner-page state-panel order-success"><CheckCircle2 size={42}/><span className="eyebrow">ORDER PLACED</span><h1>Thank you, {user?.name?.split(' ')[0]}.</h1><p>Your order has been recorded successfully.</p><div className="confirmation-number">ORDER REFERENCE <strong>{latestOrder.id}</strong></div><Link to="/orders" className="gold-button">View order history</Link></main>;
  if (!items.length) return <main className="inner-page state-panel"><h3>Your bag is empty.</h3><Link to="/" className="text-link">Return to the collection</Link></main>;

  const placeOrder = async event => {
    event.preventDefault();
    if (!address.trim() || !city.trim() || !postal.trim()) {
      setValidation('Complete all delivery address fields to continue.');
      return;
    }
    setValidation('');
    const result = await dispatch(submitOrder({
      customer: user,
      address: { line: address, city, postal },
      items,
      subtotal, discount, tax, total
    }));
    if (submitOrder.fulfilled.match(result)) dispatch(clearCart());
  };

  return <main className="inner-page">
    <Link to="/cart" className="back-link"><ArrowLeft size={15}/> Back to bag</Link>
    <div className="page-heading"><span className="eyebrow">THE FINAL DETAIL</span><h1>Checkout</h1></div>
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={placeOrder}><h2>Delivery details</h2><p>Where should we send your selection?</p><label>Street address<input value={address} onChange={e => setAddress(e.target.value)} placeholder="House number and street"/></label><div className="form-two"><label>City<input value={city} onChange={e => setCity(e.target.value)} placeholder="City"/></label><label>Postal code<input value={postal} onChange={e => setPostal(e.target.value)} placeholder="Postal code"/></label></div><div className="payment-note"><span className="eyebrow">PAYMENT</span><strong>Demo checkout</strong><small>No real payment is collected. This assignment simulates an order confirmation.</small></div>{validation && <span className="form-error">{validation}</span>}{error && <span className="form-error">{error}</span>}<button className="gold-button" disabled={status === 'loading'}>{status === 'loading' ? 'Placing order...' : `Place order · ${money(total)}`}</button></form>
      <aside className="summary-card"><span className="eyebrow">ORDER SUMMARY</span><h2>{items.length} selected pieces</h2>{items.map(item => <div key={item.id}><span>{item.title} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong></div>)}<div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside>
    </div>
  </main>;
}
