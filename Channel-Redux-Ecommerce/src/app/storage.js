const CART_KEY = 'capitolini-cart-v1';
const PREFS_KEY = 'capitolini-preferences-v1';
const SESSION_KEY = 'capitolini-session-v1';
const ORDERS_KEY = 'capitolini-orders-v1';

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export const loadCart = () => read(CART_KEY, []);
export const saveCart = cart => localStorage.setItem(CART_KEY, JSON.stringify(cart));
export const loadPreferences = () => read(PREFS_KEY, { currency: 'USD' });
export const savePreferences = preferences => localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
export const loadSession = () => read(SESSION_KEY, null);
export const saveSession = session => {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
};
export const loadOrders = () => read(ORDERS_KEY, []);
export const saveOrders = orders => localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
