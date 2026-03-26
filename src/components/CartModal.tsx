
import React from 'react';
import { useCart } from '../contexts/CartContext';
import './CartModal.css';

const CartModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, getTotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="cart-modal">
      <div className="cart-modal-content">
        <h2>Your Cart</h2>
        <div className="cart-items">
          {cart.length === 0 ? (
            <p>Your cart is empty. <a href="/products">Shop now</a>!</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <span>{item.product} - ${item.price} (Qty: {item.quantity})</span>
                <button className="remove-btn" onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-summary">
            <p className="cart-total">Total: $<span>{getTotal().toFixed(2)}</span></p>
            <button className="checkout-btn" onClick={() => { onClose(); window.location.href = '/checkout'; }}>Proceed to Checkout</button>
          </div>
        )}
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default CartModal;