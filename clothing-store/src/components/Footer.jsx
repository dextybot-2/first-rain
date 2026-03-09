import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">First Rain</h2>
          <p>ಮುಂಗಾರು ಮಳೆ - Embrace the elegance of Indian ethnic wear. Discover traditional elegance with a modern touch.</p>
          <div className="social-links">
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
            <a href="#"><Facebook size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/products">Sarees</Link>
          <Link to="/products">Kurtas</Link>
          <Link to="/products">Lehengas</Link>
          <Link to="/products">Suits</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><MapPin size={16} /> Bangalore</p>
          <p><Phone size={16} /> +91 8453674152 / +91 9886801329</p>
          <p><Mail size={16} /> pcnikitha944@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 First Rain (ಮುಂಗಾರು ಮಳೆ). All rights reserved.</p>
      </div>
    </footer>
  );
}
