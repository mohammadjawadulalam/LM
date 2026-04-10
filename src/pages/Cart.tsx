import React from 'react';
import CartItems from './cart/components/CartItems';
import OrderSummary from './cart/components/OrderSummary';
import './Cart.css';

const Cart: React.FC = () => {
  return (
    <div className="container">
      <section className="section">
        <h2 style={{ color: '#004080', marginBottom: '24px' }}>🛒 Your Cart</h2>
        <CartItems />
        <OrderSummary />
      </section>
    </div>
  );
};

export default Cart;
