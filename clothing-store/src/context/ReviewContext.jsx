import { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext();

export function ReviewProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('productReviews');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('productReviews', JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (productId, review) => {
    setReviews(prev => {
      const productReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [...productReviews, { ...review, id: Date.now(), date: new Date().toISOString() }]
      };
    });
  };

  const getReviews = (productId) => reviews[productId] || [];

  const getAverageRating = (productId) => {
    const productReviews = reviews[productId] || [];
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  const getReviewCount = (productId) => (reviews[productId] || []).length;

  return (
    <ReviewContext.Provider value={{ reviews, addReview, getReviews, getAverageRating, getReviewCount }}>
      {children}
    </ReviewContext.Provider>
  );
}

export const useReviews = () => useContext(ReviewContext);
