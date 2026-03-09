import { useState, useMemo, useEffect, useRef } from 'react';
import { categories } from '../data/products';
import { useProducts } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { useSearchParams } from 'react-router-dom';

function ScrollReveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Products() {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl && categories.includes(categoryFromUrl)) {
      setCategory(categoryFromUrl);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [category, priceRange, sortBy]);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Collection</h1>
        <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={18} />
          Filters
        </button>
      </div>

      <div className="products-layout">
        <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
          <div className="filter-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}</label>
            <div className="price-inputs">
              <input 
                type="number" 
                value={priceRange[0]} 
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                min="0"
                max="50000"
              />
              <span>to</span>
              <input 
                type="number" 
                value={priceRange[1]} 
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                min="0"
                max="50000"
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </aside>

        <div className="products-content">
          <p className="results-count">{filteredProducts.length} products found</p>
          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 50}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <p>No products match your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
