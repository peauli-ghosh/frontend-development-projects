import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import {
  fetchProducts, selectCategories, selectFilteredProducts, setCategory,
  setSearchTerm, setSortBy, setMaxPrice, clearProductFilters
} from '../features/products/productsSlice';

export default function ShopPage() {
  const dispatch = useDispatch();
  const { status, error, selectedCategory, searchTerm, sortBy, maxPrice } = useSelector(state => state.products);
  const categories = useSelector(selectCategories);
  const products = useSelector(selectFilteredProducts);

  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [dispatch, status]);

  return <>
    <Hero/>
    <main className="shop-content" id="collection">
      <div className="section-heading">
        <div><span className="eyebrow">THE COLLECTION</span><h2>Considered essentials.</h2><p>Objects selected for their form, function and lasting appeal.</p></div>
        <span className="result-count">{status === 'succeeded' ? `${products.length} pieces` : 'A curated selection'}</span>
      </div>
      <div className="shop-toolbar">
        <label className="search-box"><Search size={16}/><input value={searchTerm} onChange={e => dispatch(setSearchTerm(e.target.value))} placeholder="Search the collection..." aria-label="Search products"/></label>
        <div className="filter-group">
          <label className="select-wrap"><span>Category</span><select value={selectedCategory} onChange={e => dispatch(setCategory(e.target.value))}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
          <label className="select-wrap"><span>Sort by</span><select value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label>
          <label className="select-wrap price-filter"><span>Max price · ${maxPrice}</span><input type="range" min="10" max="1000" step="10" value={maxPrice} onChange={e => dispatch(setMaxPrice(e.target.value))}/></label>
          <button className="reset-filters" onClick={() => dispatch(clearProductFilters())} title="Reset filters"><RotateCcw size={15}/></button>
        </div>
      </div>

      {status === 'loading' && <div className="state-panel"><span className="loader"/><h3>Gathering the collection</h3><p>Fetching the latest pieces from the catalogue.</p></div>}
      {status === 'failed' && <div className="state-panel error-state"><h3>The collection is taking a moment.</h3><p>{error}</p><button className="dark-button" onClick={() => dispatch(fetchProducts())}>Try again</button></div>}
      {status === 'succeeded' && products.length === 0 && <div className="state-panel"><h3>No pieces found.</h3><p>Try another search or reset your filters.</p><button className="dark-button" onClick={() => dispatch(clearProductFilters())}>Clear filters</button></div>}
      {status === 'succeeded' && products.length > 0 && <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product}/>)}</div>}
    </main>
  </>;
}
