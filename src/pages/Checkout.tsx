// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useCart } from '../contexts/CartContext';
// import './Checkout.css';

// interface DeliveryData {
//   name: string;
//   phone: string;
//   address: string;
//   city: string;
//   notes: string;
// }

// const Checkout: React.FC = () => {
//   const { cart, getTotal } = useCart();
//   const navigate = useNavigate();

//   const [form, setForm] = useState<DeliveryData>({
//     name: '', phone: '', address: '', city: '', notes: '',
//   });
//   const [errors, setErrors] = useState<Partial<DeliveryData>>({});

//   const subtotal = getTotal();
//   const shipping = 50;
//   const total = subtotal + shipping;

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const validate = () => {
//     const errs: Partial<DeliveryData> = {};
//     if (!form.name.trim()) errs.name = 'Full name is required';
//     if (!form.phone.trim() || !/^01[3-9]\d{8}$/.test(form.phone))
//       errs.phone = 'Enter a valid 11-digit BD number';
//     if (!form.address.trim()) errs.address = 'Address is required';
//     if (!form.city.trim()) errs.city = 'City is required';
//     return errs;
//   };

//   const handleContinue = (e: React.FormEvent) => {
//     e.preventDefault();
//     const errs = validate();
//     if (Object.keys(errs).length > 0) {
//       setErrors(errs);
//       return;
//     }
//     sessionStorage.setItem('deliveryInfo', JSON.stringify(form));
//     navigate('/pay');
//   };

//   if (cart.length === 0) {
//     return (
//       <div className="checkout-page">
//         <div className="checkout-empty">
//           <p>Your cart is empty.</p>
//           <Link to="/products">Browse Products</Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="checkout-page">
//       {/* Breadcrumb */}
//       <div className="checkout-breadcrumb">
//         <Link to="/cart">Cart</Link>
//         <span className="bc-sep">›</span>
//         <span className="bc-active">Delivery</span>
//         <span className="bc-sep">›</span>
//         <span>Payment</span>
//       </div>

//       <h2 className="checkout-title">Delivery Information</h2>

//       <div className="checkout-layout">
//         {/* Form */}
//         <form className="checkout-form-card" onSubmit={handleContinue} noValidate>
//           <div className="field-group">
//             <label className="field-label">Full Name *</label>
//             <input
//               className={`field-input ${errors.name ? 'error' : ''}`}
//               name="name"
//               type="text"
//               placeholder="Your full name"
//               value={form.name}
//               onChange={handleChange}
//             />
//             {errors.name && <span className="field-error">{errors.name}</span>}
//           </div>

//           <div className="field-group">
//             <label className="field-label">Phone Number *</label>
//             <input
//               className={`field-input ${errors.phone ? 'error' : ''}`}
//               name="phone"
//               type="tel"
//               placeholder="01XXXXXXXXX"
//               value={form.phone}
//               onChange={handleChange}
//               maxLength={11}
//             />
//             {errors.phone && <span className="field-error">{errors.phone}</span>}
//           </div>

//           <div className="field-group">
//             <label className="field-label">Delivery Address *</label>
//             <input
//               className={`field-input ${errors.address ? 'error' : ''}`}
//               name="address"
//               type="text"
//               placeholder="House no, Road, Area"
//               value={form.address}
//               onChange={handleChange}
//             />
//             {errors.address && <span className="field-error">{errors.address}</span>}
//           </div>

//           <div className="field-group">
//             <label className="field-label">City / District *</label>
//             <input
//               className={`field-input ${errors.city ? 'error' : ''}`}
//               name="city"
//               type="text"
//               placeholder="e.g. Dhaka, Chittagong"
//               value={form.city}
//               onChange={handleChange}
//             />
//             {errors.city && <span className="field-error">{errors.city}</span>}
//           </div>

//           <div className="field-group">
//             <label className="field-label">Order Notes (optional)</label>
//             <textarea
//               className="field-textarea"
//               name="notes"
//               placeholder="Any special instructions..."
//               value={form.notes}
//               onChange={handleChange}
//               rows={3}
//             />
//           </div>

//           <div className="checkout-actions">
//             <Link to="/cart" className="btn-back">← Back to Cart</Link>
//             <button type="submit" className="btn-continue">
//               Continue to Payment →
//             </button>
//           </div>
//         </form>

//         {/* Order Summary */}
//         <div className="checkout-summary-card">
//           <h3 className="summary-title">Order Summary</h3>
//           <div className="summary-items">
//             {cart.map((item, i) => (
//               <div key={i} className="summary-item">
//                 <span className="summary-item-name">{item.product} × {item.quantity}</span>
//                 <span className="summary-item-price">৳ {(item.price * item.quantity).toFixed(0)}</span>
//               </div>
//             ))}
//           </div>
//           <hr className="summary-divider" />
//           <div className="summary-row">
//             <span>Subtotal</span><span>৳ {subtotal.toFixed(0)}</span>
//           </div>
//           <div className="summary-row">
//             <span>Delivery</span><span>৳ {shipping}</span>
//           </div>
//           <hr className="summary-divider" />
//           <div className="summary-total">
//             <span className="summary-total-label">Total</span>
//             <span className="summary-total-amount">৳ {total.toFixed(0)}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Checkout;







import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import './Checkout.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface DeliveryData {
  name: string; phone: string; address: string; city: string; notes: string;
}

const Checkout: React.FC = () => {
  const { cart, getTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<DeliveryData>({ name: '', phone: '', address: '', city: '', notes: '' });
  const [errors, setErrors] = useState<Partial<DeliveryData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'sslcommerz'>('cod');

  const subtotal = getTotal();
  const shipping = 50;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs: Partial<DeliveryData> = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.phone.trim() || !/^01[3-9]\d{8}$/.test(form.phone)) errs.phone = 'Enter a valid 11-digit BD number';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    return errs;
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');

      // Place order in backend
      const orderRes = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ items: cart, delivery: form, paymentMethod }),
      });
      const orderData = await orderRes.json();

      if (!orderData.success) {
        alert('Failed to place order. Please try again.');
        setSubmitting(false);
        return;
      }

      const orderId = orderData.order._id;

      if (paymentMethod === 'sslcommerz') {
        // Redirect to SSLCommerz payment
        const payRes = await fetch(`${API}/payment/init`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ orderId }),
        });
        const payData = await payRes.json();
        if (payData.success) {
          window.location.href = payData.paymentUrl;
        } else {
          alert('Payment initiation failed. Try COD instead.');
        }
      } else {
        // Cash on Delivery
        await fetch(`${API}/payment/cod`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ orderId }),
        });
        clearCart();
        navigate('/order-success');
      }
    } catch {
      alert('Something went wrong. Please try again.');
    }
    setSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <p>Your cart is empty.</p>
          <Link to="/products">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-breadcrumb">
        <Link to="/cart">Cart</Link>
        <span className="bc-sep">›</span>
        <span className="bc-active">Delivery</span>
        <span className="bc-sep">›</span>
        <span>Payment</span>
      </div>

      <h2 className="checkout-title">Delivery Information</h2>

      <div className="checkout-layout">
        <form className="checkout-form-card" onSubmit={handleContinue} noValidate>

          <div className="field-group">
            <label className="field-label">Full Name *</label>
            <input className={`field-input ${errors.name ? 'error' : ''}`} name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">Phone Number *</label>
            <input className={`field-input ${errors.phone ? 'error' : ''}`} name="phone" type="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={handleChange} maxLength={11} />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">Delivery Address *</label>
            <input className={`field-input ${errors.address ? 'error' : ''}`} name="address" type="text" placeholder="House no, Road, Area" value={form.address} onChange={handleChange} />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">City / District *</label>
            <input className={`field-input ${errors.city ? 'error' : ''}`} name="city" type="text" placeholder="e.g. Dhaka, Chittagong" value={form.city} onChange={handleChange} />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>

          <div className="field-group">
            <label className="field-label">Order Notes (optional)</label>
            <textarea className="field-textarea" name="notes" placeholder="Any special instructions..." value={form.notes} onChange={handleChange} rows={3} />
          </div>

          {/* Payment Method */}
          <div className="field-group">
            <label className="field-label">Payment Method *</label>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '12px 16px', border: `2px solid ${paymentMethod === 'cod' ? '#004080' : '#ddd'}`, borderRadius: '8px', flex: 1 }}>
                <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                💵 Cash on Delivery
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '12px 16px', border: `2px solid ${paymentMethod === 'sslcommerz' ? '#004080' : '#ddd'}`, borderRadius: '8px', flex: 1 }}>
                <input type="radio" value="sslcommerz" checked={paymentMethod === 'sslcommerz'} onChange={() => setPaymentMethod('sslcommerz')} />
                💳 Online Payment
              </label>
            </div>
          </div>

          <div className="checkout-actions">
            <Link to="/cart" className="btn-back">← Back to Cart</Link>
            <button type="submit" className="btn-continue" disabled={submitting}>
              {submitting ? 'Placing Order...' : paymentMethod === 'cod' ? 'Place Order →' : 'Continue to Payment →'}
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <div className="checkout-summary-card">
          <h3 className="summary-title">Order Summary</h3>
          <div className="summary-items">
            {cart.map((item, i) => (
              <div key={i} className="summary-item">
                <span className="summary-item-name">{item.product} × {item.quantity}</span>
                <span className="summary-item-price">৳ {(item.price * item.quantity).toFixed(0)}</span>
              </div>
            ))}
          </div>
          <hr className="summary-divider" />
          <div className="summary-row"><span>Subtotal</span><span>৳ {subtotal.toFixed(0)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>৳ {shipping}</span></div>
          <hr className="summary-divider" />
          <div className="summary-total">
            <span className="summary-total-label">Total</span>
            <span className="summary-total-amount">৳ {total.toFixed(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;