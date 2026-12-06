import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { decrementQuantity, incrementQuantity, removeFromCart, selectCartItems, selectCartSubtotal, selectCartDiscount, selectCartTax, selectCartTotal } from '../features/cart/cartSlice';
import { selectIsAuthenticated } from '../features/auth/authSlice';

const money = value => `$${value.toFixed(2)}`;

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const authenticated = useSelector(selectIsAuthenticated);
  return <main className="inner-page">
    <Link to="/" className="back-link"><ArrowLeft size={15}/> Continue shopping</Link>
    <div className="page-heading"><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag<span className="heading-count">({items.reduce((n, item) => n + item.quantity, 0)})</span></h1></div>
    {items.length === 0 ? <div className="state-panel"><h3>Your bag is waiting.</h3><p>Discover something worth keeping.</p><Link to="/" className="gold-button">Explore the collection</Link></div> : <div className="cart-layout">
      <div className="cart-list">{items.map(item => <article className="cart-item" key={item.id}>
        <div className="cart-thumb"><img src={item.image} alt={item.title}/></div>
        <div className="cart-item-info"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><strong>{money(item.price)}</strong><div className="quantity-control"><button onClick={() => dispatch(decrementQuantity(item.id))} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => dispatch(incrementQuantity(item.id))} aria-label="Increase quantity"><Plus size={13}/></button></div></div>
        <button className="remove-item" onClick={() => dispatch(removeFromCart(item.id))} aria-label={`Remove ${item.title}`}><Trash2 size={16}/></button>
      </article>)}</div>
      <aside className="summary-card"><span className="eyebrow">ORDER SUMMARY</span><h2>Your total</h2><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Collection discount</span><strong className="discount-value">−{money(discount)}</strong></div><div><span>Estimated tax (8%)</span><strong>{money(tax)}</strong></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><small>10% collection discount applied to orders over $150.</small><button className="gold-button checkout-button" onClick={() => navigate(authenticated ? '/checkout' : '/login', { state: { from: '/checkout' } })}>Continue to checkout</button></aside>
    </div>}
  </main>;
}
