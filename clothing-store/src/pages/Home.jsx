import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/StoreContext';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import ClickSpark from '../components/ClickSpark';
import TextPressure from '../components/TextPressure';
import Masonry from '../components/Masonry';
import Silk from '../components/Silk';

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

const categoryImages = {
  "Sarees": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
  "Kurtas": "https://images.unsplash.com/photo-1585128792020-803d29415281?w=400",
  "Kurtis": "https://images.unsplash.com/photo-1625910513413-5fc45fc17e51?w=400",
  "Sherwani": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
  "Lehengas": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
  "Suits": "https://images.unsplash.com/photo-1544016872-3447e50b5405?w=400",
  "Dresses": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
  "Dhotis": "https://images.unsplash.com/photo-1585128792020-803d29415281?w=400",
  "Salwars": "https://images.unsplash.com/photo-1544016872-3447e50b5405?w=400",
  "Blazers": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
  "Shawls": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400"
};

const categoryFallback = (label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#1e3a8a'/><stop offset='100%' stop-color='#3b82f6'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='52' font-family='Arial, sans-serif'>${label}</text></svg>`)}`;

export default function Home() {
  const { products, newArrivalShowcase } = useProducts();
  const featuredProducts = products.slice(0, 4);
  const mainCategories = categories.filter(c => c !== "All").slice(0, 8);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-silk-bg" aria-hidden="true">
          <Silk speed={4.8} scale={1.15} color="#3f7cff" noiseIntensity={1.2} rotation={0.12} />
        </div>
        <div className="hero-content">
          <h1>Discover Your Style</h1>
          <p>Traditional Indian elegance meets modern fashion</p>
          <ClickSpark sparkColor="#60a5fa" sparkSize={12} sparkRadius={18}>
            <Link to="/products" className="hero-btn">Shop Now</Link>
          </ClickSpark>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="section-title category-title">Shop by Category</h2>
        <div className="categories-grid">
          {mainCategories.map((cat, index) => (
            <ScrollReveal key={cat} delay={index * 50}>
              <Link to={`/products?category=${encodeURIComponent(cat)}`} className="category-card">
                <img
                  src={categoryImages[cat] || products.find((p) => p.category === cat)?.image || categoryFallback(cat)}
                  alt={cat}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = categoryFallback(cat);
                  }}
                />
                <div className="category-overlay">
                  <h3>{cat}</h3>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="featured">
        <h2 className="section-title">Featured Collection</h2>
        <div className="product-grid">
          {featuredProducts.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 100}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <ScrollReveal>
        <section className="category-banner">
          <div className="banner-content">
            <h2>ಮುಂಗಾರು ಮಳೆ</h2>
            <h3>First Rain</h3>
            <p>Embrace the essence of Indian tradition</p>
            <ClickSpark sparkColor="#93c5fd" sparkSize={10} sparkRadius={16}>
              <Link to="/products" className="hero-btn">Explore Collection</Link>
            </ClickSpark>
          </div>
        </section>
      </ScrollReveal>

      <section className="featured">
        <div className="section-pressure-wrap">
          <TextPressure
            text="New Arrivals"
            className="section-title"
            textColor="var(--primary)"
            width
            weight
            italic={false}
            alpha={false}
            flex={false}
            stroke={false}
            minFontSize={28}
          />
        </div>
        <div className="new-arrivals-spacer" aria-hidden="true" />
        <ScrollReveal delay={120}>
          <div className="new-arrivals-showcase">
            <Masonry
              items={newArrivalShowcase}
              animateFrom="bottom"
              scaleOnHover
              hoverScale={0.97}
              blurToFocus
              colorShiftOnHover={false}
            />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
