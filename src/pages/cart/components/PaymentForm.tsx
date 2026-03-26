// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useCart } from '../../../contexts/CartContext'; // Path to source/contexts/CartContext.tsx

// interface PaymentFormData {
//   cardNumber: string;
//   expiry: string;
//   cvv: string;
// }

// const PaymentForm: React.FC = () => {
//   console.log('PaymentForm rendered'); // Debug
//   const [formData, setFormData] = useState<PaymentFormData>({
//     cardNumber: '',
//     expiry: '',
//     cvv: ''
//   });
//   const { clearCart } = useCart();
//   const navigate = useNavigate();

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Payment submitted'); // Debug
//     alert('Payment processed successfully!');
//     clearCart();
//     navigate('/order-success');
//   };

//   return (
//     <form onSubmit={handleSubmit} className="payment-form" style={{ maxWidth: '400px', margin: '0 auto' }}>
//       <h3>Payment Information</h3>
//       <input
//         type="text"
//         name="cardNumber"
//         placeholder="Card Number"
//         value={formData.cardNumber}
//         onChange={handleChange}
//         required
//         style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
//       />
//       <input
//         type="text"
//         name="expiry"
//         placeholder="Expiry Date (MM/YY)"
//         value={formData.expiry}
//         onChange={handleChange}
//         required
//         style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
//       />
//       <input
//         type="text"
//         name="cvv"
//         placeholder="CVV"
//         value={formData.cvv}
//         onChange={handleChange}
//         required
//         style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
//       />
//       <button type="submit" className="btn">Pay Now</button>
//     </form>
//   );
// };

// export default PaymentForm;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext'; // Adjusted for your source/contexts/

interface PaymentInfo {
  method: 'credit-card' | 'bkash' | 'cod';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  bkashNumber?: string;
}

const PaymentForm: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'bkash' | 'cod'>('credit-card');
  const [formData, setFormData] = useState<PaymentInfo>({ method: 'credit-card' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const { clearCart } = useCart();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateCreditCard = (data: PaymentInfo) => {
    const errors: { [key: string]: string } = {};
    if (!data.cardNumber) {
      errors.cardNumber = 'Card number is required';
    } else if (data.cardNumber.length !== 16 || isNaN(Number(data.cardNumber))) {
      errors.cardNumber = 'Card number must be 16 digits';
    }
    if (!data.expiryDate) {
      errors.expiryDate = 'Expiry date is required';
    }
    if (!data.cvv) {
      errors.cvv = 'CVV is required';
    } else if (data.cvv.length < 3 || data.cvv.length > 4 || isNaN(Number(data.cvv))) {
      errors.cvv = 'CVV must be 3 or 4 digits';
    }
    return errors;
  };

  const validateBkash = (data: PaymentInfo) => {
    const errors: { [key: string]: string } = {};
    if (!data.bkashNumber) {
      errors.bkashNumber = 'Bkash number is required';
    } else if (data.bkashNumber.length !== 11 || isNaN(Number(data.bkashNumber))) {
      errors.bkashNumber = 'Bkash number must be 11 digits';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    let validationErrors: { [key: string]: string } = {};

    if (paymentMethod === 'credit-card') {
      validationErrors = validateCreditCard(formData);
    } else if (paymentMethod === 'bkash') {
      validationErrors = validateBkash(formData);
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }

    // Simulate payment processing
    setTimeout(() => {
      alert('Payment processed successfully!');
      clearCart();
      navigate('/order-success');
      setLoading(false);
    }, 2000); // 2-second delay for demo
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h3>Payment Information</h3>

      {/* Payment Method Selection */}
      <div className="grid grid-cols-3 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <button
          type="button"
          className={`p-4 border rounded-lg flex items-center gap-2 ${paymentMethod === 'credit-card' ? 'border-blue-500 bg-gray-100' : 'border-gray-200'}`}
          onClick={() => setPaymentMethod('credit-card')}
          style={{ padding: '16px', border: paymentMethod === 'credit-card' ? '1px solid #004080' : '1px solid #ddd', borderRadius: '8px', background: paymentMethod === 'credit-card' ? '#f0f0f0' : 'white', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          💳 <span>Credit Card</span>
        </button>
        <button
          type="button"
          className={`p-4 border rounded-lg flex items-center gap-2 ${paymentMethod === 'bkash' ? 'border-blue-500 bg-gray-100' : 'border-gray-200'}`}
          onClick={() => setPaymentMethod('bkash')}
          style={{ padding: '16px', border: paymentMethod === 'bkash' ? '1px solid #004080' : '1px solid #ddd', borderRadius: '8px', background: paymentMethod === 'bkash' ? '#f0f0f0' : 'white', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          📱 <span>Bkash</span>
        </button>
        <button
          type="button"
          className={`p-4 border rounded-lg flex items-center gap-2 ${paymentMethod === 'cod' ? 'border-blue-500 bg-gray-100' : 'border-gray-200'}`}
          onClick={() => setPaymentMethod('cod')}
          style={{ padding: '16px', border: paymentMethod === 'cod' ? '1px solid #004080' : '1px solid #ddd', borderRadius: '8px', background: paymentMethod === 'cod' ? '#f0f0f0' : 'white', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          💰 <span>Cash on Delivery</span>
        </button>
      </div>

      {/* Credit Card Fields */}
      {paymentMethod === 'credit-card' && (
        <div className="space-y-4" style={{ marginTop: '24px' }}>
          <div>
            <label className="block text-sm font-medium mb-1">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="1234567890123456"
              value={formData.cardNumber || ''}
              onChange={handleChange}
              maxLength={16}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
            />
            {errors.cardNumber && <p className="text-sm text-red-500 mt-1">{errors.cardNumber}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="block text-sm font-medium mb-1">Expiry Date</label>
              <input
                type="text"
                name="expiryDate"
                placeholder="MM/YY"
                value={formData.expiryDate || ''}
                onChange={handleChange}
                maxLength={5}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              />
              {errors.expiryDate && <p className="text-sm text-red-500 mt-1">{errors.expiryDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">CVV</label>
              <input
                type="password"
                name="cvv"
                placeholder="123"
                value={formData.cvv || ''}
                onChange={handleChange}
                maxLength={4}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              />
              {errors.cvv && <p className="text-sm text-red-500 mt-1">{errors.cvv}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Bkash Fields */}
      {paymentMethod === 'bkash' && (
        <div className="space-y-4" style={{ marginTop: '24px' }}>
          <div>
            <label className="block text-sm font-medium mb-1">Bkash Number</label>
            <input
              type="text"
              name="bkashNumber"
              placeholder="017XXXXXXXX"
              value={formData.bkashNumber || ''}
              onChange={handleChange}
              maxLength={11}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
            />
            {errors.bkashNumber && <p className="text-sm text-red-500 mt-1">{errors.bkashNumber}</p>}
          </div>
        </div>
      )}

      {/* COD Message */}
      {paymentMethod === 'cod' && (
        <p className="text-sm text-gray-600" style={{ marginTop: '24px' }}>You will pay in cash upon delivery.</p>
      )}

      <button type="submit" className="btn" style={{ width: '100%', padding: '12px', backgroundColor: '#ffcc00', color: '#004080', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        {loading ? 'Processing...' : 'Place Order'}
      </button>
    </form>
  );
};

export default PaymentForm;