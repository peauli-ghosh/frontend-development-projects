export const actionLogger = store => next => action => {
  if (import.meta.env.DEV) {
    const started = performance.now();
    const result = next(action);
    const elapsed = (performance.now() - started).toFixed(2);
    console.info(`[Redux] ${action.type} (${elapsed}ms)`);
    return result;
  }
  return next(action);
};

export const persistenceMiddleware = store => next => action => {
  const result = next(action);
  if (action.type.startsWith('cart/')) {
    localStorage.setItem('capitolini-cart-v1', JSON.stringify(store.getState().cart.items));
  }
  if (action.type.startsWith('preferences/')) {
    localStorage.setItem('capitolini-preferences-v1', JSON.stringify(store.getState().preferences));
  }
  if (action.type === 'auth/login') {
    localStorage.setItem('capitolini-session-v1', JSON.stringify(store.getState().auth.user));
  }
  if (action.type === 'auth/logout') {
    localStorage.removeItem('capitolini-session-v1');
  }
  if (action.type === 'orders/submitOrder/fulfilled') {
    localStorage.setItem('capitolini-orders-v1', JSON.stringify(store.getState().orders.items));
  }
  return result;
};
