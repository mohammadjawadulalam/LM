import React from 'react';
import CartItems from './cart/components/CartItems'; // New component for cart list
import OrderSummary from './cart/components/OrderSummary'; // New component for total and actions
import './Cart.css';

const Cart: React.FC = () => {
  return (
    <div className="container">
      <section className="section">
        <h2>Your Cart</h2>
        <CartItems />  {/* Handles cart items list and empty state */}
        <OrderSummary />  {/* Handles total, checkout, and continue shopping links */}
      </section>
    </div>
  );
};

export default Cart;