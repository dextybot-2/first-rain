import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useProducts } from '../context/StoreContext';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [filters, setFilters] = useState({
    category: 'All',
    priceMin: 0,
    priceMax: 50000,
    rating: 0
  });
  const { products } = useProducts();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query && filters.category === 'All' && filters.priceMin === 0 && filters.priceMax === 50000 && filters.rating === 0) {
      setResults(products.slice(0, 8));
      return;
    }

    let filtered = [...products];

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'All') {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    filtered = filtered.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);

    setResults(filtered.slice(0, 12));
  }, [query, filters, products]);

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
    onClose();
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-header">
          <div className="search-input-wrapper">
            <Search size={20} />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button className="clear-btn" onClick={() => setQuery('')}>
                <X size={18} />
              </button>
            )}
          </div>
          <button className="close-search" onClick={onClose}>Cancel</button>
        </div>

        <div className="search-filters">
          <select value={filters.category} onChange={e => setFilters({...filters, category: e.target.value})}>
            <option value="All">All Categories</option>
            <option value="Sarees">Sarees</option>
            <option value="Kurtas">Kurtas</option>
            <option value="Kurtis">Kurtis</option>
            <option value="Sherwani">Sherwani</option>
            <option value="Lehengas">Lehengas</option>
            <option value="Suits">Suits</option>
            <option value="Dresses">Dresses</option>
            <option value="Dhotis">Dhotis</option>
            <option value="Salwars">Salwars</option>
            <option value="Blazers">Blazers</option>
            <option value="Shawls">Shawls</option>
          </select>

          <select value={filters.rating} onChange={e => setFilters({...filters, rating: Number(e.target.value)})}>
            <option value="0">Any Rating</option>
            <option value="4">4★ & above</option>
            <option value="3">3★ & above</option>
            <option value="2">2★ & above</option>
          </select>

          <select value={`${filters.priceMin}-${filters.priceMax}`} 
            onChange={e => {
              const [min, max] = e.target.value.split('-').map(Number);
              setFilters({...filters, priceMin: min, priceMax: max});
            }}>
            <option value="0-50000">Any Price</option>
            <option value="0-5000">Under ₹5,000</option>
            <option value="5000-15000">₹5,000 - ₹15,000</option>
            <option value="15000-30000">₹15,000 - ₹30,000</option>
            <option value="30000-50000">Above ₹30,000</option>
          </select>
        </div>

        <div className="search-results">
          <p className="results-info">{results.length} results found</p>
          <div className="results-grid">
            {results.map(product => (
              <div key={product.id} className="search-result-item" onClick={() => handleProductClick(product.id)}>
                <img src={product.image} alt={product.name} />
                <div className="result-details">
                  <h4>{product.name}</h4>
                  <p className="result-category">{product.category}</p>
                  <p className="result-price">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
          {results.length === 0 && (
            <div className="no-results">
              <p>No products found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
