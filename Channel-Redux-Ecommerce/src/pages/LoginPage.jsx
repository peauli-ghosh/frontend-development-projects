import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { login } from '../features/auth/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const submit = event => {
    event.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter your name and a valid email address.');
      return;
    }
    dispatch(login({ name: name.trim(), email: email.trim() }));
    navigate(location.state?.from || '/account', { replace: true });
  };
  return <main className="inner-page auth-page"><div className="auth-card"><span className="eyebrow">WELCOME TO CAPITOLINI</span><h1>Sign in to continue.</h1><p>This is a simulated account for the assignment. No password or real account is required.</p><form onSubmit={submit}><label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Full name"/></label><label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label>{error && <span className="form-error">{error}</span>}<button className="gold-button" type="submit">Continue</button></form><Link to="/" className="text-link">Return to the collection</Link></div></main>;
}
