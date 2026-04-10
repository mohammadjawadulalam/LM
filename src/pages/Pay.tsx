import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

type PaymentMethod = 'cod' | 'bkash' | 'card';

interface CardData {
  number: string;
  expiry: string;
  cvv: string;
  holder: string;
}

interface BkashData {
  number: string;
  txnId: string;
}

const Pay: React.FC = () => {
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [method, setMethod] = useState<PaymentMethod>('cod');
  const [card, setCard] = useState<CardData>({ number: '', expiry: '', cvv: '', holder: '' });
  const [bkash, setBkash] = useState<BkashData>({ number: '', txnId: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [delivery, setDelivery] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('deliveryInfo');
    if (stored) setDelivery(JSON.parse(stored));
  }, []);

  const subtotal = getTotal();
  const shipping = 50;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <p style={{ fontSize: '18px', marginBottom: '16px' }}>No items in cart.</p>
        <Link to="/products" style={{ color: '#004080', textDecoration: 'underline' }}>Shop Now</Link>
      </div>
    );
  }

  const formatCardNumber = (val: string) => {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (method === 'card') {
      if (!card.holder.trim()) errs.holder = 'Cardholder name is required';
      if (card.number.replace(/\s/g, '').length !== 16) errs.number = 'Card number must be 16 digits';
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) errs.expiry = 'Use MM/YY format';
      if (card.cvv.length < 3 || card.cvv.length > 4) errs.cvv = 'CVV must be 3-4 digits';
    }

    if (method === 'bkash') {
      if (!/^01[3-9]\d{8}$/.test(bkash.number)) errs.bkash_number = 'Enter a valid 11-digit bKash number';
      if (!bkash.txnId.trim()) errs.txnId = 'Transaction ID is required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      clearCart();
      sessionStorage.removeItem('deliveryInfo');
      navigate('/order-success');
    }, 1800);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 14px',
    border: '1px solid #ddd',
    borderRadius: '7px',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    marginTop: '6px',
  };
  const errStyle: React.CSSProperties = { color: '#e53e3e', fontSize: '12px', marginTop: '4px' };
  const labelStyle: React.CSSProperties = { display: 'block', fontWeight: '600', color: '#333', marginBottom: '14px' };

  const MethodButton = ({ id, label, icon }: { id: PaymentMethod; label: string; icon: string }) => (
    <button
      type="button"
      onClick={() => { setMethod(id); setErrors({}); }}
      style={{
        flex: 1,
        padding: '14px 10px',
        border: method === id ? '2px solid #004080' : '1.5px solid #ddd',
        borderRadius: '10px',
        backgroundColor: method === id ? '#e8f0fe' : 'white',
        cursor: 'pointer',
        fontWeight: method === id ? '700' : '400',
        color: method === id ? '#004080' : '#555',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        transition: 'all 0.2s',
      }}
    >
      <span style={{ fontSize: '26px' }}>{icon}</span>
      {label}
    </button>
  );

  return (
    <div style={{ backgroundColor: '#f4f6f9', minHeight: '100vh', padding: '30px 0' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 16px' }}>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '28px', fontSize: '14px', color: '#999' }}>
          <Link to="/cart" style={{ color: '#004080' }}>Cart</Link>
          <span>›</span>
          <Link to="/checkout" style={{ color: '#004080' }}>Delivery</Link>
          <span>›</span>
          <span style={{ color: '#004080', fontWeight: '600' }}>Payment</span>
        </div>

        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', alignItems: 'flex-start' }}>

          {/* Left: Payment form */}
          <form onSubmit={handleSubmit} style={{ flex: 1, minWidth: '300px' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: '20px' }}>
              <h2 style={{ color: '#004080', marginBottom: '22px', fontSize: '20px' }}>💳 Payment Method</h2>

              {/* Method selector */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '28px' }}>
                <MethodButton id="cod" label="Cash on Delivery" icon="💰" />
                <MethodButton id="bkash" label="bKash" icon="📱" />
                <MethodButton id="card" label="Credit / Debit Card" icon="💳" />
              </div>

              {/* COD */}
              {method === 'cod' && (
                <div style={{
                  backgroundColor: '#f0fff4',
                  border: '1px solid #9ae6b4',
                  borderRadius: '8px',
                  padding: '16px',
                  color: '#276749',
                }}>
                  <p style={{ fontWeight: '600', marginBottom: '6px' }}>✅ Cash on Delivery selected</p>
                  <p style={{ fontSize: '14px' }}>Pay in cash when your order arrives at your doorstep. No advance payment needed.</p>
                </div>
              )}

              {/* bKash */}
              {method === 'bkash' && (
                <div>
                  <div style={{
                    backgroundColor: '#fff0f6',
                    border: '1px solid #fbb6ce',
                    borderRadius: '8px',
                    padding: '14px',
                    marginBottom: '20px',
                    fontSize: '14px',
                    color: '#97266d',
                  }}>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>📱 bKash Payment Instructions:</p>
                    <p>1. Send <strong>৳ {total}</strong> to bKash: <strong>01XXXXXXXXX</strong></p>
                    <p>2. Enter your bKash number & Transaction ID below</p>
                  </div>

                  <label style={labelStyle}>
                    Your bKash Number *
                    <input
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={bkash.number}
                      onChange={e => setBkash({ ...bkash, number: e.target.value.replace(/\D/g, '').slice(0, 11) })}
                      style={{ ...inputStyle, borderColor: errors.bkash_number ? '#e53e3e' : '#ddd' }}
                    />
                    {errors.bkash_number && <p style={errStyle}>{errors.bkash_number}</p>}
                  </label>

                  <label style={labelStyle}>
                    Transaction ID (TxnID) *
                    <input
                      type="text"
                      placeholder="e.g. 8N7A3K2L1X"
                      value={bkash.txnId}
                      onChange={e => setBkash({ ...bkash, txnId: e.target.value })}
                      style={{ ...inputStyle, borderColor: errors.txnId ? '#e53e3e' : '#ddd' }}
                    />
                    {errors.txnId && <p style={errStyle}>{errors.txnId}</p>}
                  </label>
                </div>
              )}

              {/* Credit/Debit Card */}
              {method === 'card' && (
                <div>
                  {/* Card preview */}
                  <div style={{
                    background: 'linear-gradient(135deg, #004080 0%, #0066cc 100%)',
                    borderRadius: '12px',
                    padding: '24px',
                    color: 'white',
                    marginBottom: '24px',
                    fontFamily: 'monospace',
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    <div style={{ fontSize: '22px', letterSpacing: '4px', marginBottom: '16px' }}>
                      {card.number || '•••• •••• •••• ••••'}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                      <div>
                        <div style={{ opacity: 0.7, fontSize: '11px', marginBottom: '2px' }}>CARDHOLDER</div>
                        <div>{card.holder.toUpperCase() || 'YOUR NAME'}</div>
                      </div>
                      <div>
                        <div style={{ opacity: 0.7, fontSize: '11px', marginBottom: '2px' }}>EXPIRES</div>
                        <div>{card.expiry || 'MM/YY'}</div>
                      </div>
                    </div>
                    <div style={{ position: 'absolute', right: '24px', top: '24px', opacity: 0.3, fontSize: '40px' }}>💳</div>
                  </div>

                  <label style={labelStyle}>
                    Cardholder Name *
                    <input
                      type="text"
                      placeholder="As shown on card"
                      value={card.holder}
                      onChange={e => setCard({ ...card, holder: e.target.value })}
                      style={{ ...inputStyle, borderColor: errors.holder ? '#e53e3e' : '#ddd' }}
                    />
                    {errors.holder && <p style={errStyle}>{errors.holder}</p>}
                  </label>

                  <label style={labelStyle}>
                    Card Number *
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={e => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                      maxLength={19}
                      style={{ ...inputStyle, borderColor: errors.number ? '#e53e3e' : '#ddd', letterSpacing: '2px' }}
                    />
                    {errors.number && <p style={errStyle}>{errors.number}</p>}
                  </label>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <label style={labelStyle}>
                      Expiry Date *
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={card.expiry}
                        onChange={e => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                        maxLength={5}
                        style={{ ...inputStyle, borderColor: errors.expiry ? '#e53e3e' : '#ddd' }}
                      />
                      {errors.expiry && <p style={errStyle}>{errors.expiry}</p>}
                    </label>

                    <label style={labelStyle}>
                      CVV *
                      <input
                        type="password"
                        placeholder="•••"
                        value={card.cvv}
                        onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                        maxLength={4}
                        style={{ ...inputStyle, borderColor: errors.cvv ? '#e53e3e' : '#ddd' }}
                      />
                      {errors.cvv && <p style={errStyle}>{errors.cvv}</p>}
                    </label>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '8px', fontSize: '13px', color: '#777' }}>
                    <span>🔒 Secured & encrypted</span>
                    <span>✅ Visa / Mastercard accepted</span>
                  </div>
                </div>
              )}
            </div>

            {/* Delivery summary (if available) */}
            {delivery && (
              <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ color: '#004080', margin: 0, fontSize: '16px' }}>📦 Delivering To</h3>
                  <Link to="/checkout" style={{ color: '#004080', fontSize: '13px' }}>Edit</Link>
                </div>
                <p style={{ margin: '4px 0', color: '#333', fontWeight: '600' }}>{delivery.name}</p>
                <p style={{ margin: '4px 0', color: '#555', fontSize: '14px' }}>{delivery.address}, {delivery.city}</p>
                <p style={{ margin: '4px 0', color: '#555', fontSize: '14px' }}>📞 {delivery.phone}</p>
              </div>
            )}

            {/* Place order */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: loading ? '#aaa' : '#ffcc00',
                color: '#004080',
                border: 'none',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '17px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s',
              }}
            >
              {loading ? '⏳ Placing Order...' : `✅ Place Order — ৳ ${total}`}
            </button>

            <Link to="/checkout" style={{ display: 'block', textAlign: 'center', marginTop: '14px', color: '#777', fontSize: '14px' }}>
              ← Back to Delivery
            </Link>
          </form>

          {/* Right: Order summary */}
          <div style={{ width: '300px', minWidth: '260px' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', position: 'sticky', top: '80px' }}>
              <h3 style={{ color: '#004080', marginBottom: '16px', borderBottom: '2px solid #ffcc00', paddingBottom: '10px' }}>
                🧾 Order Summary
              </h3>

              {cart.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: '600', fontSize: '14px', color: '#333' }}>{item.product}</p>
                    <p style={{ margin: 0, color: '#999', fontSize: '12px' }}>Qty: {item.quantity}</p>
                  </div>
                  <span style={{ fontWeight: '600', color: '#004080', fontSize: '14px' }}>৳ {(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}

              <hr style={{ margin: '14px 0', borderColor: '#eee' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: '#555', fontSize: '14px' }}>
                <span>Subtotal</span><span>৳ {subtotal.toFixed(0)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', color: '#555', fontSize: '14px' }}>
                <span>Delivery</span><span>৳ {shipping}</span>
              </div>

              <hr style={{ margin: '14px 0', borderColor: '#eee' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '18px' }}>
                <span>Total</span>
                <span style={{ color: '#004080' }}>৳ {total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pay;
