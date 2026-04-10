import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext';

const CartItems: React.FC = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
        <p style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Your cart is empty</p>
        <p style={{ color: '#999', marginBottom: '24px' }}>Add some products to get started!</p>
        <button
          onClick={() => navigate('/products')}
          style={{
            padding: '12px 28px',
            backgroundColor: '#004080',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '15px',
          }}
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      {/* Table header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 120px 80px 40px',
        padding: '10px 16px',
        backgroundColor: '#004080',
        color: 'white',
        borderRadius: '8px 8px 0 0',
        fontWeight: '600',
        fontSize: '14px',
        gap: '8px',
      }}>
        <span>Product</span>
        <span style={{ textAlign: 'center' }}>Price</span>
        <span style={{ textAlign: 'center' }}>Quantity</span>
        <span style={{ textAlign: 'right' }}>Subtotal</span>
        <span></span>
      </div>

      {/* Items */}
      {cart.map((item, index) => (
        <div
          key={index}
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 120px 80px 40px',
            alignItems: 'center',
            padding: '16px',
            backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9',
            borderBottom: '1px solid #eee',
            gap: '8px',
          }}
        >
          {/* Product */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/logo.jpeg"
              alt={item.product}
              style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
            />
            <span style={{ fontWeight: '600', color: '#333' }}>{item.product}</span>
          </div>

          {/* Price */}
          <span style={{ textAlign: 'center', color: '#555' }}>৳ {item.price.toFixed(0)}</span>

          {/* Quantity */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <button
              onClick={() => updateQuantity(index, item.quantity - 1)}
              disabled={item.quantity <= 1}
              style={{
                width: '30px', height: '30px',
                backgroundColor: item.quantity > 1 ? '#eee' : '#f5f5f5',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: item.quantity > 1 ? 'pointer' : 'not-allowed',
                fontWeight: 'bold', fontSize: '16px',
              }}
            >−</button>
            <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: '700' }}>{item.quantity}</span>
            <button
              onClick={() => updateQuantity(index, item.quantity + 1)}
              style={{
                width: '30px', height: '30px',
                backgroundColor: '#eee',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold', fontSize: '16px',
              }}
            >+</button>
          </div>

          {/* Subtotal */}
          <span style={{ textAlign: 'right', fontWeight: '700', color: '#004080' }}>
            ৳ {(item.price * item.quantity).toFixed(0)}
          </span>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(index)}
            title="Remove"
            style={{
              background: '#fff0f0',
              border: '1px solid #fcc',
              borderRadius: '4px',
              padding: '6px',
              cursor: 'pointer',
              color: '#e53e3e',
              fontSize: '16px',
            }}
          >🗑️</button>
        </div>
      ))}
    </div>
  );
};

export default CartItems;
