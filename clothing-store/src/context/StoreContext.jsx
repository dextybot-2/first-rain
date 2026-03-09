import { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts } from '../data/products';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size = 'M', color = 'Black') => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, size, color, quantity: 1 }];
    });
  };

  const removeFromCart = (id, size, color) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.size === size && item.color === color)));
  };

  const updateQuantity = (id, size, color, quantity) => {
    if (quantity < 1) {
      removeFromCart(id, size, color);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id && item.size === size && item.color === color
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  };

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('adminProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [newArrivalShowcase, setNewArrivalShowcase] = useState(() => {
    const saved = localStorage.getItem('newArrivalShowcase');
    if (saved) return JSON.parse(saved);

    return initialProducts.slice(0, 8).map((p, index) => ({
      id: Date.now() + index,
      img: p.image,
      url: `/products/${p.id}`,
      height: [380, 320, 420, 340, 360, 400, 330, 390][index % 8]
    }));
  });

  useEffect(() => {
    localStorage.setItem('adminProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('newArrivalShowcase', JSON.stringify(newArrivalShowcase));
  }, [newArrivalShowcase]);

  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addShowcaseItem = (item) => {
    const newItem = { ...item, id: Date.now() };
    setNewArrivalShowcase((prev) => [newItem, ...prev]);
  };

  const updateShowcaseItem = (id, updates) => {
    setNewArrivalShowcase((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const deleteShowcaseItem = (id) => {
    setNewArrivalShowcase((prev) => prev.filter((item) => item.id !== id));
  };

  const resetShowcaseFromProducts = () => {
    setNewArrivalShowcase(
      products.slice(0, 8).map((p, index) => ({
        id: Date.now() + index,
        img: p.image,
        url: `/products/${p.id}`,
        height: [380, 320, 420, 340, 360, 400, 330, 390][index % 8]
      }))
    );
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        newArrivalShowcase,
        addShowcaseItem,
        updateShowcaseItem,
        deleteShowcaseItem,
        resetShowcaseFromProducts
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);
