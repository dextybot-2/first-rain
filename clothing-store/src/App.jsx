import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider, WishlistProvider, ProductsProvider } from './context/StoreContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ReviewProvider } from './context/ReviewContext';
import { OrderProvider } from './context/OrderContext';
import { UserProfileProvider } from './context/UserProfileContext';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import SearchModal from './components/SearchModal';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Profile from './pages/Profile';
import { Toaster } from 'react-hot-toast';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('firstRainVisited');
    if (hasVisited) {
      setShowSplash(false);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowSearch(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    localStorage.setItem('firstRainVisited', 'true');
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Toaster position="top-right" />
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <ProductsProvider>
              <CartProvider>
                <WishlistProvider>
                  <ReviewProvider>
                    <OrderProvider>
                      <UserProfileProvider>
                        <NotificationProvider>
                          <div className="app">
                            <Navbar onSearch={() => setShowSearch(true)} />
                            <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />
                            <main className="main-content">
                              <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/products" element={<Products />} />
                                <Route path="/products/:id" element={<ProductDetail />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/wishlist" element={<Wishlist />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/admin" element={<Admin />} />
                                <Route path="/orders" element={<Orders />} />
                                <Route path="/orders/:id" element={<OrderDetail />} />
                                <Route path="/profile" element={<Profile />} />
                              </Routes>
                            </main>
                            <Footer />
                          </div>
                        </NotificationProvider>
                      </UserProfileProvider>
                    </OrderProvider>
                  </ReviewProvider>
                </WishlistProvider>
              </CartProvider>
            </ProductsProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
