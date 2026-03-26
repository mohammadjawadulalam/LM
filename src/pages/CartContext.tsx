import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  product: string;
  price: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: string, price: number) => void;
  buyNow: (product: string, price: number) => void;
  removeFromCart: (index: number) => void;
  getTotal: () => number;
  clearCart: () => void;
  showCartModal: () => void;
  closeCartModal: () => void;
  isModalOpen: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: string, price: number) => {
    setCart((prevCart) => [...prevCart, { product, price }]);
    alert(`${product} added to cart!`);
  };

  const buyNow = (product: string, price: number) => {
    alert(`Buying ${product} for $${price}. Redirecting to payment...`);
    setCart([]);
    window.location.href = '/checkout';
  };

  const removeFromCart = (index: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  const getTotal = () => cart.reduce((total, item) => total + item.price, 0);

  const clearCart = () => setCart([]);

  const showCartModal = () => setIsModalOpen(true);

  const closeCartModal = () => setIsModalOpen(false);

  return (
    <CartContext.Provider value={{ cart, addToCart, buyNow, removeFromCart, getTotal, clearCart, showCartModal, closeCartModal, isModalOpen }}>
      {children}
    </CartContext.Provider>
  );
};