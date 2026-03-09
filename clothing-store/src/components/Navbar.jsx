import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Search } from 'lucide-react';
import { useCart, useWishlist } from '../context/StoreContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useMemo } from 'react';
import StaggeredMenu from './StaggeredMenu';

export default function Navbar({ onSearch }) {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const { user, isAdmin, logout } = useAuth();

  const menuItems = useMemo(() => {
    const base = [
      { label: 'Home', link: '/' },
      { label: 'Shop', link: '/products' },
      { label: `Wishlist (${wishlist.length})`, link: '/wishlist' }
    ];

    if (user) {
      base.push({ label: 'My Orders', link: '/orders' });
      base.push({ label: 'Profile', link: '/profile' });
      base.push({ label: 'Logout', onClick: logout });
    } else {
      base.push({ label: 'Login', link: '/login' });
    }

    base.push({
      label: isDark ? 'Light Mode' : 'Dark Mode',
      onClick: toggleTheme
    });

    if (isAdmin) {
      base.push({ label: 'Admin', link: '/admin' });
    }

    return base;
  }, [isAdmin, isDark, logout, toggleTheme, user, wishlist.length]);

  const socialItems = useMemo(
    () => [
      { label: 'GitHub', link: 'https://github.com/dextybot-2/first-rain' },
      { label: 'Instagram', link: 'https://instagram.com' },
      { label: 'LinkedIn', link: 'https://linkedin.com' }
    ],
    []
  );

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">First Rain</Link>

        <div className="nav-icons">
          <button className="theme-toggle" onClick={onSearch} title="Search (Ctrl+K)">
            <Search size={22} />
          </button>

          <Link to="/wishlist" className="icon-link">
            <Heart size={22} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-link">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          <div className="nav-menu-slot">
            <StaggeredMenu
              className="nav-staggered-menu"
              position="right"
              colors={['#93c5fd', '#2563eb']}
              items={menuItems}
              socialItems={socialItems}
              displaySocials
              displayItemNumbering
              menuButtonColor="var(--text)"
              openMenuButtonColor="#ffffff"
              accentColor="var(--primary)"
              changeMenuColorOnOpen
              closeOnClickAway
              logoUrl="/vite.svg"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
