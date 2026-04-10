// import React from 'react';
// import { Link } from 'react-router-dom';

// const OrderSuccess: React.FC = () => {
//   return (
//     <div style={{
//       minHeight: '80vh',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       backgroundColor: '#f4f6f9',
//       padding: '40px 16px',
//     }}>
//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '16px',
//         padding: '52px 40px',
//         textAlign: 'center',
//         maxWidth: '480px',
//         width: '100%',
//         boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
//       }}>
//         {/* Success icon */}
//         <div style={{
//           width: '80px',
//           height: '80px',
//           backgroundColor: '#f0fff4',
//           border: '3px solid #48bb78',
//           borderRadius: '50%',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           margin: '0 auto 24px',
//           fontSize: '36px',
//         }}>
//           ✅
//         </div>

//         <h2 style={{ color: '#004080', fontSize: '26px', marginBottom: '12px' }}>Order Placed Successfully!</h2>
//         <p style={{ color: '#666', fontSize: '16px', marginBottom: '8px' }}>
//           Thank you for shopping with <strong>LUMOTIX BD</strong>.
//         </p>
//         <p style={{ color: '#888', fontSize: '14px', marginBottom: '36px' }}>
//           Your order has been confirmed. We'll contact you shortly on your phone to confirm delivery details.
//         </p>

//         <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
//           <Link
//             to="/products"
//             style={{
//               padding: '12px 28px',
//               backgroundColor: '#ffcc00',
//               color: '#004080',
//               borderRadius: '8px',
//               textDecoration: 'none',
//               fontWeight: '700',
//               fontSize: '15px',
//             }}
//           >
//             Continue Shopping
//           </Link>
//           <Link
//             to="/"
//             style={{
//               padding: '12px 28px',
//               border: '1.5px solid #004080',
//               color: '#004080',
//               borderRadius: '8px',
//               textDecoration: 'none',
//               fontWeight: '600',
//               fontSize: '15px',
//             }}
//           >
//             Go to Home
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderSuccess;


import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext';

const OrderSuccess: React.FC = () => {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f4f6f9',
      padding: '40px 16px',
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '52px 40px',
        textAlign: 'center',
        maxWidth: '480px',
        width: '100%',
        boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: '#f0fff4',
          border: '3px solid #48bb78',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
          fontSize: '36px',
        }}>
          ✅
        </div>

        <h2 style={{ color: '#004080', fontSize: '26px', marginBottom: '12px' }}>
          Order Placed Successfully!
        </h2>
        <p style={{ color: '#666', fontSize: '16px', marginBottom: '8px' }}>
          Thank you for shopping with <strong>LUMOTIX BD</strong>.
        </p>
        <p style={{ color: '#888', fontSize: '14px', marginBottom: '36px' }}>
          Your order has been confirmed. We'll contact you shortly on your phone to confirm delivery details.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/products"
            style={{
              padding: '12px 28px',
              backgroundColor: '#ffcc00',
              color: '#004080',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '15px',
            }}
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            style={{
              padding: '12px 28px',
              border: '1.5px solid #004080',
              color: '#004080',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '15px',
            }}
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;