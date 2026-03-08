import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Menu, X, Sun, Moon, User, LogOut, LayoutDashboard, Search, Package } from 'lucide-react';
import { useCart, useWishlist } from '../context/StoreContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar({ onSearch }) {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const { user, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">First Rain</Link>
        
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist ({wishlist.length})</Link>
          {user && <Link to="/orders" onClick={() => setMenuOpen(false)}>My Orders</Link>}
          {isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>}
        </div>

        <div className="nav-icons">
          <button className="theme-toggle" onClick={onSearch} title="Search (Ctrl+K)">
            <Search size={22} />
          </button>
          
          <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Light Mode' : 'Dark Mode'}>
            {isDark ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          
          {user && (
            <>
              <Link to="/profile" className="icon-link" title="My Profile">
                <User size={22} />
              </Link>
              <Link to="/orders" className="icon-link" title="My Orders">
                <Package size={22} />
              </Link>
              {isAdmin && (
                <Link to="/admin" className="icon-link" title="Admin Dashboard">
                  <LayoutDashboard size={22} />
                </Link>
              )}
              <button className="icon-link" onClick={logout} title="Logout">
                <LogOut size={22} />
              </button>
            </>
          )}
          
          {!user && (
            <Link to="/login" className="icon-link" title="Login">
              <User size={22} />
            </Link>
          )}
          
          <Link to="/wishlist" className="icon-link">
            <Heart size={22} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-link">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
