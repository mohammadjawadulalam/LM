import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess: React.FC = () => {
  console.log('OrderSuccess component rendered'); // Debug log
  return (
    <div className="order-success" style={{ textAlign: 'center', padding: '50px' }}>
      <h2>Order Successful!</h2>
      <p>Thank you for your purchase. Your order has been placed.</p>
      <Link to="/products" className="btn">Continue Shopping</Link>
    </div>
  );
};

export default OrderSuccess;