import { describe, it, expect } from 'vitest';
import reducer, { setCategory, setSearchTerm, setSortBy, selectFilteredProducts } from './productsSlice';

const products = [
  { id: 1, title: 'Amber Vase', description: 'Hand finished vessel', category: 'home', price: 30, rating: { rate: 4.5, count: 20 } },
  { id: 2, title: 'Bronze Lamp', description: 'Sculptural light', category: 'home', price: 80, rating: { rate: 4.8, count: 12 } },
  { id: 3, title: 'Linen Shirt', description: 'Soft cotton', category: 'clothing', price: 45, rating: { rate: 4.2, count: 8 } }
];

const initial = {
  products: {
    ids: [1, 2, 3], entities: Object.fromEntries(products.map(product => [product.id, product])),
    selectedCategory: 'All', searchTerm: '', sortBy: 'featured', maxPrice: 1000
  }
};

describe('product filters and selectors', () => {
  it('filters by category', () => {
    const state = { products: reducer(initial.products, setCategory('home')) };
    expect(selectFilteredProducts(state).map(item => item.id)).toEqual([1, 2]);
  });

  it('searches by title and sorts by price', () => {
    let productsState = reducer(initial.products, setSearchTerm('lamp'));
    productsState = reducer(productsState, setSortBy('price-high'));
    expect(selectFilteredProducts({ products: productsState }).map(item => item.title)).toEqual(['Bronze Lamp']);
  });
});
