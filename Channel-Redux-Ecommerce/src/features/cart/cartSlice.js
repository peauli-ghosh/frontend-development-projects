import { createSlice, createSelector } from '@reduxjs/toolkit';
import { loadCart } from '../../app/storage';

const initialState = { items: loadCart() };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find(item => item.id === product.id);
      if (existing) existing.quantity += 1;
      else state.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: 1
      });
    },
    incrementQuantity(state, action) {
      const item = state.items.find(entry => entry.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity(state, action) {
      const item = state.items.find(entry => entry.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      else state.items = state.items.filter(entry => entry.id !== action.payload);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart(state) { state.items = []; }
  }
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = state => state.cart.items;
export const selectCartCount = createSelector([selectCartItems], items => items.reduce((sum, item) => sum + item.quantity, 0));
export const selectCartSubtotal = createSelector([selectCartItems], items => items.reduce((sum, item) => sum + item.price * item.quantity, 0));
export const selectCartDiscount = createSelector([selectCartSubtotal], subtotal => subtotal >= 150 ? subtotal * 0.1 : 0);
export const selectCartTax = createSelector([selectCartSubtotal, selectCartDiscount], (subtotal, discount) => (subtotal - discount) * 0.08);
export const selectCartTotal = createSelector([selectCartSubtotal, selectCartDiscount, selectCartTax], (subtotal, discount, tax) => subtotal - discount + tax);
