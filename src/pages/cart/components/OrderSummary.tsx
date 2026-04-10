import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext';

const OrderSummary: React.FC = () => {
  const { cart, getTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return null;

  const subtotal = getTotal();
  const shipping = 50;
  const total = subtotal + shipping;
  const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{
        backgroundColor: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '10px',
        padding: '24px',
        width: '100%',
        maxWidth: '380px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      }}>
        <h3 style={{ color: '#004080', marginBottom: '20px', fontSize: '18px', borderBottom: '2px solid #ffcc00', paddingBottom: '10px' }}>
          Order Summary
        </h3>

        {/* Item breakdown */}
        {cart.map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', color: '#555' }}>
            <span>{item.product} × {item.quantity}</span>
            <span>৳ {(item.price * item.quantity).toFixed(0)}</span>
          </div>
        ))}

        <hr style={{ margin: '14px 0', borderColor: '#eee' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#555' }}>
          <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
          <span>৳ {subtotal.toFixed(0)}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', color: '#555' }}>
          <span>Delivery Charge</span>
          <span>৳ {shipping}</span>
        </div>

        <hr style={{ margin: '14px 0', borderColor: '#eee' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '18px', marginBottom: '22px' }}>
          <span>Total</span>
          <span style={{ color: '#004080' }}>৳ {total.toFixed(0)}</span>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#ffcc00',
            color: '#004080',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '700',
            fontSize: '16px',
            cursor: 'pointer',
            marginBottom: '12px',
            transition: 'background-color 0.2s',
          }}
          onMouseOver={e => (e.currentTarget.style.backgroundColor = '#e6b800')}
          onMouseOut={e => (e.currentTarget.style.backgroundColor = '#ffcc00')}
        >
          Proceed to Checkout →
        </button>

        <Link
          to="/products"
          style={{ display: 'block', textAlign: 'center', color: '#004080', fontSize: '14px' }}
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSummary;
