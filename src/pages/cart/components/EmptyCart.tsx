import React from 'react';
import { Link } from 'react-router-dom';

const EmptyCart: React.FC = () => {
  return (
    <div className="empty-cart" style={{ textAlign: 'center', padding: '20px' }}>
      <h3>Your cart is empty</h3>
      <p>Add some products to get started!</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
};

export default EmptyCart;