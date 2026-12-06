import { describe, it, expect } from 'vitest';
import reducer, { addToCart, incrementQuantity, decrementQuantity, removeFromCart, selectCartSubtotal, selectCartDiscount, selectCartTax, selectCartTotal } from './cartSlice';

const product = { id: 1, title: 'Test object', price: 100, image: '/test.jpg', category: 'home' };

describe('cart reducer and selectors', () => {
  it('adds a product and increments an existing product', () => {
    let state = reducer(undefined, addToCart(product));
    expect(state.items).toHaveLength(1);
    state = reducer(state, addToCart(product));
    expect(state.items[0].quantity).toBe(2);
  });

  it('changes and removes quantities', () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, incrementQuantity(1));
    expect(state.items[0].quantity).toBe(2);
    state = reducer(state, decrementQuantity(1));
    expect(state.items[0].quantity).toBe(1);
    state = reducer(state, removeFromCart(1));
    expect(state.items).toHaveLength(0);
  });

  it('calculates subtotal, discount, tax and total', () => {
    const state = { cart: { items: [{ ...product, quantity: 2 }] } };
    expect(selectCartSubtotal(state)).toBe(200);
    expect(selectCartDiscount(state)).toBe(20);
    expect(selectCartTax(state)).toBe(14.4);
    expect(selectCartTotal(state)).toBeCloseTo(194.4);
  });
});
