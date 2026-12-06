import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star } from 'lucide-react';
import { fetchProducts, productSelectors } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(state => productSelectors.selectById(state, Number(id)));
  const status = useSelector(state => state.products.status);
  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [dispatch, status]);
  if (status === 'loading' || status === 'idle') return <div className="state-panel"><span className="loader"/><p>Loading piece...</p></div>;
  if (!product) return <div className="state-panel"><h3>Piece not found.</h3><Link to="/" className="text-link">Return to the collection</Link></div>;
  return <main className="inner-page product-detail">
    <Link to="/" className="back-link"><ArrowLeft size={15}/> Back to collection</Link>
    <div className="detail-grid">
      <div className="detail-image"><img src={product.image} alt={product.title}/></div>
      <div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><div className="detail-rating"><Star size={15} fill="currentColor"/> {product.rating.rate} <span>({product.rating.count} reviews)</span></div><strong className="detail-price">${product.price.toFixed(2)}</strong><p>{product.description}</p><button className="gold-button" onClick={() => dispatch(addToCart(product))}><ShoppingBag size={16}/> Add to bag</button><div className="detail-note">Complimentary delivery on orders over $150.</div></div>
    </div>
  </main>;
}
