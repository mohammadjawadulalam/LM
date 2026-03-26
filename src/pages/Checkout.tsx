// import React from 'react';
// import { Link } from 'react-router-dom';
// import DeliveryForm from './cart/components/DeliveryForm'; // New component for delivery details
// import PaymentForm from './cart/components/PaymentForm'; // New component for payment and purchase
// import OrderSummary from './cart/components/OrderSummary'; // New component for total summary
// import './Checkout.css';

// const Checkout: React.FC = () => {
//   return (
//     <div className="container">
//       <section className="section">
//         <h2>Checkout</h2>
//         <DeliveryForm />  {/* Handles delivery address and phone */}
//         <PaymentForm />   {/* Handles payment details and purchase submission */}
//         <OrderSummary />  {/* Shows item count, total, and shipping */}
//         <Link to="/cart" className="btn" style={{ display: 'block', textAlign: 'center', marginTop: '20px' }}>Back to Cart</Link>
//       </section>
//     </div>
//   );
// };

// export default Checkout;

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext'; // Add this import
import DeliveryForm from './cart/components/DeliveryForm';
import PaymentForm from './cart/components/PaymentForm';
import OrderSummary from './cart/components/OrderSummary';
import './Checkout.css';

const Checkout: React.FC = () => {
  const { user } = useAuth();

  React.useEffect(() => {
    console.log('Checkout component: Checking user on mount', user);
    if (!user) {
      console.log('No user found, forcing reload to load from localStorage');
      window.location.reload(); // Force reload to trigger AuthContext useEffect
    }
  }, [user]);

  return (
    <div className="container">
      <section className="section">
        <h2>Checkout</h2>
        <DeliveryForm />
        <PaymentForm />
        <OrderSummary />
        <Link to="/cart" className="btn" style={{ display: 'block', textAlign: 'center', marginTop: '20px' }}>Back to Cart</Link>
      </section>
    </div>
  );
};

export default Checkout;