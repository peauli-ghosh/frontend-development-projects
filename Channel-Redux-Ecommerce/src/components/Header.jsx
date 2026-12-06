import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, UserRound } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';
import { selectIsAuthenticated } from '../features/auth/authSlice';

export default function Header() {
  const count = useSelector(selectCartCount);
  const authenticated = useSelector(selectIsAuthenticated);
  return <header className="site-header">
    <Link to="/" className="wordmark">CAPITOLINI<span>®</span></Link>
    <nav className="main-nav">
      <NavLink to="/" end>Shop</NavLink>
      <a href="/#collection">Collection</a>
      {authenticated && <NavLink to="/orders">Orders</NavLink>}
    </nav>
    <div className="header-actions">
      <NavLink to={authenticated ? '/account' : '/login'} className="account-link"><UserRound size={16}/><span>{authenticated ? 'Account' : 'Sign in'}</span></NavLink>
      <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={17}/><span>Bag</span><b>{count}</b></Link>
    </div>
  </header>;
}
