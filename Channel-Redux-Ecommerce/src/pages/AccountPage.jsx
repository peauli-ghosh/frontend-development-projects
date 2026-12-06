import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout, selectCurrentUser } from '../features/auth/authSlice';
import { setCurrency } from '../features/preferences/preferencesSlice';

export default function AccountPage() {
  const user = useSelector(selectCurrentUser);
  const currency = useSelector(state => state.preferences.currency);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return <main className="inner-page account-page"><div className="page-heading"><span className="eyebrow">YOUR CAPITOLINI</span><h1>Account</h1></div><section className="account-card"><span className="eyebrow">SIGNED IN AS</span><h2>{user?.name}</h2><p>{user?.email}</p><div className="account-setting"><label htmlFor="currency">Display currency</label><select id="currency" value={currency} onChange={e => dispatch(setCurrency(e.target.value))}><option value="USD">USD — US Dollar</option><option value="INR">INR — Indian Rupee</option><option value="EUR">EUR — Euro</option><option value="GBP">GBP — British Pound</option></select></div><div className="account-links"><Link to="/orders" className="text-link">View order history</Link><button className="outline-button" onClick={() => { dispatch(logout()); navigate('/'); }}>Sign out</button></div></section></main>;
}
