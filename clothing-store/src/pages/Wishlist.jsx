import { Link } from 'react-router-dom';
import { useWishlist, useCart } from '../context/StoreContext';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { formatPrice } from '../utils/currency';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <Heart size={64} strokeWidth={1} />
        <h2>Your wishlist is empty</h2>
        <p>Save items you love by clicking the heart icon.</p>
        <Link to="/products" className="shop-btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>
      <p className="wishlist-count">{wishlist.length} items</p>

      <div className="wishlist-grid">
        {wishlist.map(product => (
          <div key={product.id} className="wishlist-item">
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>
            
            <div className="wishlist-item-info">
              <Link to={`/products/${product.id}`}>
                <h3>{product.name}</h3>
              </Link>
              <p className="wishlist-category">{product.category}</p>
              <p className="wishlist-price">{formatPrice(product.price)}</p>
            </div>

            <div className="wishlist-actions">
              <button 
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>
              <button 
                className="remove-wishlist-btn"
                onClick={() => removeFromWishlist(product.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
