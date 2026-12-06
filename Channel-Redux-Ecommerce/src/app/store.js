import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import ordersReducer from '../features/orders/ordersSlice';
import preferencesReducer from '../features/preferences/preferencesSlice';
import { actionLogger, persistenceMiddleware } from './middleware';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    preferences: preferencesReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(actionLogger, persistenceMiddleware)
});
