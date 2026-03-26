import React from 'react';
import { useCart } from '../../../contexts/CartContext'; // Adjusted for source/contexts/

interface CartItemProps {
  product: string;
  price: number;
  quantity: number; // Added quantity prop
  index: number;
}

const CartItem: React.FC<CartItemProps> = ({ product, price, quantity, index }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value);
    updateQuantity(index, newQuantity);
  };

  return (
    <div className="cart-item" style={{ display: 'flex', justifyContent: 'space-between', margin: '10px 0', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <span>{product} - ${price} (Qty: {quantity})</span>
      <div>
        <input
          type="number"
          value={quantity} // Use the actual quantity
          onChange={handleQuantityChange}
          min="1"
          style={{ width: '50px', marginRight: '10px' }}
        />
        <button onClick={() => removeFromCart(index)} style={{ background: '#ff0000', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;