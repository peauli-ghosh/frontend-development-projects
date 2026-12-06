import { createAsyncThunk, createEntityAdapter, createSlice, createSelector } from '@reduxjs/toolkit';

const productsAdapter = createEntityAdapter({
  selectId: product => product.id,
  sortComparer: (a, b) => a.title.localeCompare(b.title)
});

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { signal, rejectWithValue }) => {
    try {
      const response = await fetch('https://fakestoreapi.com/products', { signal });
      if (!response.ok) throw new Error(`Product service returned ${response.status}`);
      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      return rejectWithValue(error.message || 'Unable to load products.');
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: 'idle',
  error: null,
  selectedCategory: 'All',
  searchTerm: '',
  sortBy: 'featured',
  maxPrice: 1000
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action) { state.selectedCategory = action.payload; },
    setSearchTerm(state, action) { state.searchTerm = action.payload; },
    setSortBy(state, action) { state.sortBy = action.payload; },
    setMaxPrice(state, action) { state.maxPrice = Number(action.payload); },
    clearProductFilters(state) {
      state.selectedCategory = 'All';
      state.searchTerm = '';
      state.sortBy = 'featured';
      state.maxPrice = 1000;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => { state.status = 'loading'; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message || 'Something went wrong.';
      });
  }
});

export const { setCategory, setSearchTerm, setSortBy, setMaxPrice, clearProductFilters } = productsSlice.actions;
export default productsSlice.reducer;

export const productSelectors = productsAdapter.getSelectors(state => state.products);
export const selectCategories = createSelector(
  [productSelectors.selectAll],
  products => ['All', ...new Set(products.map(product => product.category))]
);
export const selectFilteredProducts = createSelector(
  [productSelectors.selectAll, state => state.products.selectedCategory, state => state.products.searchTerm, state => state.products.sortBy, state => state.products.maxPrice],
  (products, category, searchTerm, sortBy, maxPrice) => {
    const term = searchTerm.trim().toLowerCase();
    const filtered = products.filter(product => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesSearch = !term || `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch && product.price <= maxPrice;
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating.rate - a.rating.rate;
      return a.id - b.id;
    });
  }
);
