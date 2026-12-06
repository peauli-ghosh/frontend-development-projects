import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import AccountPage from './pages/AccountPage';
import { clearLatestOrder } from './features/orders/ordersSlice';

function ScrollReset() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  useEffect(() => { window.scrollTo(0, 0); if (pathname !== '/checkout') dispatch(clearLatestOrder()); }, [pathname, dispatch]);
  return null;
}

function Layout() {
  return <><ScrollReset/><Header/><Routes>
    <Route path="/" element={<ShopPage/>}/>
    <Route path="/product/:id" element={<ProductPage/>}/>
    <Route path="/cart" element={<CartPage/>}/>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/checkout" element={<ProtectedRoute><CheckoutPage/></ProtectedRoute>}/>
    <Route path="/orders" element={<ProtectedRoute><OrdersPage/></ProtectedRoute>}/>
    <Route path="/account" element={<ProtectedRoute><AccountPage/></ProtectedRoute>}/>
    <Route path="*" element={<main className="state-panel"><h2>Page not found</h2><a href="/">Return to shop</a></main>}/>
  </Routes><footer className="site-footer"><span className="footer-mark">CAPITOLINI</span><span>Objects chosen to be kept.</span><span>© 2026 Capitolini Editions</span></footer></>;
}

export default function App() {
  return <BrowserRouter><Layout/></BrowserRouter>;
}
