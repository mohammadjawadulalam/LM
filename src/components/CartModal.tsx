import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './CartModal.css';

const CartModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const goToCart = () => {
    onClose();
    navigate('/cart');
  };

  const goToCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="cart-modal">
      <div className="cart-modal-content">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>🛒 Your Cart ({totalItems})</h2>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#555' }}
          >✕</button>
        </div>

        {/* Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px 0', color: '#777' }}>
              <p style={{ fontSize: '16px', marginBottom: '12px' }}>Your cart is empty.</p>
              <button
                onClick={() => { onClose(); navigate('/products'); }}
                style={{ color: '#004080', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '14px' }}
              >
                Browse Products →
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ fontWeight: '600', color: '#004080', fontSize: '15px' }}>{item.product}</div>
                  <div style={{ color: '#666', fontSize: '13px', marginTop: '2px' }}>৳ {item.price} each</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    style={{ width: '26px', height: '26px', border: '1px solid #ddd', borderRadius: '4px', background: '#f5f5f5', cursor: 'pointer', fontWeight: 'bold' }}
                  >−</button>
                  <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: '600' }}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(index, item.quantity + 1)}
                    style={{ width: '26px', height: '26px', border: '1px solid #ddd', borderRadius: '4px', background: '#f5f5f5', cursor: 'pointer', fontWeight: 'bold' }}
                  >+</button>
                </div>

                <div style={{ minWidth: '70px', textAlign: 'right', fontWeight: '700', color: '#004080' }}>
                  ৳ {(item.price * item.quantity).toFixed(0)}
                </div>

                <button
                  onClick={() => removeFromCart(index)}
                  className="remove-btn"
                  style={{ marginLeft: '8px', padding: '6px 10px' }}
                >🗑️</button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-summary">
            <p className="cart-total">
              Total: <span>৳ {getTotal().toFixed(0)}</span>
            </p>
            <button className="checkout-btn" onClick={goToCheckout}>
              Proceed to Checkout
            </button>
            <button
              onClick={goToCart}
              style={{
                width: '100%',
                marginTop: '10px',
                padding: '10px',
                background: 'white',
                color: '#004080',
                border: '1.5px solid #004080',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              View Full Cart
            </button>
          </div>
        )}

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default CartModal;
