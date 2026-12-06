import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const add = () => {
    dispatch(addToCart(product));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  };
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image-wrap">
      <img src={product.image} alt={product.title} loading="lazy"/>
      <span className="product-category">{product.category}</span>
    </Link>
    <div className="product-info">
      <div><Link to={`/product/${product.id}`} className="product-title">{product.title}</Link><span className="product-rating">★ {product.rating?.rate ?? '—'} <small>({product.rating?.count ?? 0})</small></span></div>
      <div className="product-buy"><strong>${product.price.toFixed(2)}</strong><button onClick={add} aria-label={`Add ${product.title} to bag`} className={added ? 'added' : ''}>{added ? 'Added' : <><Plus size={14}/> Add</>}</button></div>
    </div>
  </article>;
}
