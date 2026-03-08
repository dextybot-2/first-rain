import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts, useCart, useWishlist } from '../context/StoreContext';
import { useReviews } from '../context/ReviewContext';
import { Heart, ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import { formatPrice } from '../utils/currency';

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { getReviews, getAverageRating, getReviewCount, addReview } = useReviews();
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, name: '', comment: '' });

  if (!product) {
    return <div className="not-found"><h2>Product not found</h2><Link to="/products">Back to Shop</Link></div>;
  }

  const inWishlist = isInWishlist(product.id);
  const reviews = getReviews(product.id);
  const avgRating = getAverageRating(product.id);
  const reviewCount = getReviewCount(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    addReview(product.id, newReview);
    setNewReview({ rating: 5, name: '', comment: '' });
    setShowReviewForm(false);
  };

  return (
    <div className="product-detail">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} /> Back to Shop
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <div className="rating-stars" style={{ display: 'flex' }}>
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star} 
                  size={18} 
                  fill={star <= avgRating ? '#fbbf24' : 'none'} 
                  color={star <= avgRating ? '#fbbf24' : '#d1d5db'} 
                />
              ))}
            </div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {avgRating > 0 ? `${avgRating}` : 'No ratings'} ({reviewCount} reviews)
            </span>
          </div>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>

          <div className="detail-options">
            <div className="option-group">
              <label>Size</label>
              <div className="size-options">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label>Color</label>
              <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                {product.colors.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="detail-actions">
            <button className={`add-to-cart-btn large ${addedToCart ? 'added' : ''}`} onClick={handleAddToCart}>
              <ShoppingCart size={18} />
              {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
            </button>
            <button className={`wishlist-btn-large ${inWishlist ? 'active' : ''}`} onClick={handleWishlist}>
              <Heart size={18} fill={inWishlist ? '#e74c3c' : 'none'} />
              {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <div className="reviews-header">
          <h2>Customer Reviews</h2>
          <button className="shop-btn" onClick={() => setShowReviewForm(!showReviewForm)}>
            Write a Review
          </button>
        </div>

        {showReviewForm && (
          <form className="review-form" onSubmit={handleSubmitReview}>
            <h3>Write Your Review</h3>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  className={star <= newReview.rating ? 'active' : ''}
                  onClick={() => setNewReview({ ...newReview, rating: star })}
                >
                  <Star size={24} fill={star <= newReview.rating ? '#fbbf24' : 'none'} color="#fbbf24" />
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Your Name"
              value={newReview.name}
              onChange={e => setNewReview({ ...newReview, name: e.target.value })}
              required
              style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid var(--border)', borderRadius: '10px' }}
            />
            <textarea
              placeholder="Share your experience with this product..."
              value={newReview.comment}
              onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
              required
            />
            <button type="submit" className="shop-btn" style={{ marginTop: '15px' }}>
              Submit Review
            </button>
          </form>
        )}

        <div className="review-list">
          {reviews.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
              No reviews yet. Be the first to review this product!
            </p>
          )}
          {reviews.slice().reverse().map(review => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <div>
                  <span className="reviewer-name">{review.name || 'Anonymous'}</span>
                  <div className="rating-stars" style={{ marginTop: '5px' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={14} fill={star <= review.rating ? '#fbbf24' : 'none'} color={star <= review.rating ? '#fbbf24' : '#d1d5db'} />
                    ))}
                  </div>
                </div>
                <span className="review-date">
                  {new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <p className="review-text">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
