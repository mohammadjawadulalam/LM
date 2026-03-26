// import React from 'react';
// import { useCart } from '../../../contexts/CartContext'; // Adjusted for source/contexts/
// import CartItem from './CartItem';
// import EmptyCart from './EmptyCart';

// const CartItems: React.FC = () => {
//   const { cart } = useCart();

//   return (
//     <div id="cart-items">
//       {cart.length === 0 ? (
//         <EmptyCart />
//       ) : (
//         cart.map((item, index) => (
//           <CartItem key={index} product={item.product} price={item.price} quantity={item.quantity} index={index} />
//         ))
//       )}
//     </div>
//   );
// };

// export default CartItems;
import React from 'react';
import { useCart } from '../../../contexts/CartContext'; // Adjust path if needed (e.g., '../../contexts/CartContext')

// Define CartItem interface to match your context (adjust if your cart has different fields)
interface CartItem {
  product: string;
  price: number;
  quantity: number;
}

const CartItems: React.FC = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();

  // Debug: Log cart data to check if it's loading correctly
  console.log('CartItems - Cart data:', cart);

  return (
    <div style={{ marginBottom: '24px' }}>
      {cart.length === 0 ? (
        <p>Your cart is empty. <a href="/products">Shop now</a>!</p>
      ) : (
        cart.map((item: any, index: number) => ( // Use 'any' temporarily to avoid type errors; replace with CartItem if fixed
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '16px' }}>
            {/* Image placeholder - update src if you have item.image */}
            <img
              src="/logo.jpeg" // Replace with item.image if available in context
              alt={item.product || 'Product'}
              style={{ width: '96px', height: '96px', objectFit: 'cover', borderRadius: '8px' }}
            />
            
            <div style={{ flex: 1 }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>{item.product || 'Unknown Product'}</h3>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>High-quality automotive lighting product.</p>
              <p style={{ fontWeight: 'bold', color: '#004080', marginBottom: '8px' }}>
                &#2547; {item.price || 0}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => updateQuantity && updateQuantity(index, (item.quantity || 1) - 1)}
                disabled={(item.quantity || 1) <= 1}
                style={{ padding: '8px', backgroundColor: '#ddd', border: 'none', borderRadius: '4px', cursor: (item.quantity || 1) > 1 ? 'pointer' : 'not-allowed' }}
              >
                -
              </button>
              <span style={{ width: '32px', textAlign: 'center' }}>{item.quantity || 1}</span>
              <button
                onClick={() => updateQuantity && updateQuantity(index, (item.quantity || 1) + 1)}
                style={{ padding: '8px', backgroundColor: '#ddd', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeFromCart && removeFromCart(index)}
              style={{ padding: '8px', backgroundColor: '#ff0000', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              🗑️
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default CartItems;