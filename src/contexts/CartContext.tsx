// import React, { createContext, useContext, useState, useEffect } from 'react';

// export interface CartItem {
//   product: string;
//   price: number;
//   quantity: number;
// }

// interface CartContextType {
//   cart: CartItem[];
//   addToCart: (product: string, price: number) => void;
//   buyNow: (product: string, price: number) => void;
//   removeFromCart: (index: number) => void;
//   updateQuantity: (index: number, quantity: number) => void;
//   getTotal: () => number;
//   clearCart: () => void;
//   showCartModal: () => void;
//   closeCartModal: () => void;
//   isModalOpen: boolean;
// }

// const CartContext = createContext<CartContextType | undefined>(undefined);

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) throw new Error('useCart must be used within CartProvider');
//   return context;
// };

// export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [cart, setCart] = useState<CartItem[]>(() => {
//     try {
//       const stored = localStorage.getItem('cart');
//       return stored ? JSON.parse(stored) : [];
//     } catch {
//       return [];
//     }
//   });
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(cart));
//   }, [cart]);

//   const addToCart = (product: string, price: number) => {
//     setCart((prev) => {
//       const existing = prev.find((item) => item.product === product);
//       if (existing) {
//         return prev.map((item) =>
//           item.product === product ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { product, price, quantity: 1 }];
//     });
//     setIsModalOpen(true); // open cart modal instead of alert
//   };

//   const buyNow = (product: string, price: number) => {
//     setCart((prev) => {
//       const existing = prev.find((item) => item.product === product);
//       if (existing) {
//         return prev.map((item) =>
//           item.product === product ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { product, price, quantity: 1 }];
//     });
//     window.location.href = '/checkout';
//   };

//   const removeFromCart = (index: number) => {
//     setCart((prev) => prev.filter((_, i) => i !== index));
//   };

//   const updateQuantity = (index: number, quantity: number) => {
//     if (quantity <= 0) {
//       removeFromCart(index);
//     } else {
//       setCart((prev) => prev.map((item, i) => i === index ? { ...item, quantity } : item));
//     }
//   };

//   const getTotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);

//   const clearCart = () => setCart([]);

//   const showCartModal = () => setIsModalOpen(true);
//   const closeCartModal = () => setIsModalOpen(false);

//   return (
//     <CartContext.Provider value={{
//       cart, addToCart, buyNow, removeFromCart, updateQuantity,
//       getTotal, clearCart, showCartModal, closeCartModal, isModalOpen,
//     }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  product: string;
  price: number;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: string, price: number) => void;
  buyNow: (product: string, price: number, navigate?: (path: string) => void) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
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
    try {
      const stored = localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product === product);
      if (existing) {
        return prev.map((item) =>
          item.product === product ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, price, quantity: 1 }];
    });
    setIsModalOpen(true);
  };

  const buyNow = (product: string, price: number, navigate?: (path: string) => void) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product === product);
      if (existing) {
        return prev.map((item) =>
          item.product === product ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, price, quantity: 1 }];
    });
    if (navigate) {
      navigate('/checkout');
    } else {
      window.location.href = '/checkout';
    }
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
    } else {
      setCart((prev) =>
        prev.map((item, i) => (i === index ? { ...item, quantity } : item))
      );
    }
  };

  const getTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const clearCart = () => setCart([]);

  const showCartModal = () => setIsModalOpen(true);
  const closeCartModal = () => setIsModalOpen(false);

  return (
    <CartContext.Provider
      value={{
        cart, addToCart, buyNow, removeFromCart, updateQuantity,
        getTotal, clearCart, showCartModal, closeCartModal, isModalOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};