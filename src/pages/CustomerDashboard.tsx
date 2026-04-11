import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface OrderItem { product: string; price: number; quantity: number; }
interface Delivery { name: string; phone: string; address: string; city: string; notes: string; }
interface Order {
  _id: string;
  items: OrderItem[];
  delivery: Delivery;
  subtotal: number;
  shippingCharge: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  placed: '#f59e0b',
  confirmed: '#3b82f6',
  processing: '#8b5cf6',
  shipped: '#06b6d4',
  delivered: '#10b981',
  cancelled: '#ef4444',
};

const STATUS_ICONS: Record<string, string> = {
  placed: '📦',
  confirmed: '✅',
  processing: '⚙️',
  shipped: '🚚',
  delivered: '🎉',
  cancelled: '❌',
};

const CustomerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);
  const [user, setUser] = useState<any>(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchOrders(token);
    } catch {
      navigate('/login');
    }
  }, []);

  const fetchOrders = async (token?: string) => {
    setLoading(true);
    try {
      const t = token || localStorage.getItem('token');
      const res = await fetch(`${API}/orders/my-orders`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      const data = await res.json();
      if (data.success) setOrders(data.orders);
    } catch { }
    setLoading(false);
  };

  const cancelOrder = async (orderId: string) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API}/orders/${orderId}/cancel`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: 'cancelled' } : o));
        if (selected?._id === orderId) setSelected(prev => prev ? { ...prev, orderStatus: 'cancelled' } : null);
        alert('Order cancelled successfully.');
      } else {
        alert(data.message || 'Could not cancel order.');
      }
    } catch {
      alert('Something went wrong.');
    }
    setCancelling(false);
  };

  const totalSpent = orders.filter(o => o.orderStatus !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const delivered = orders.filter(o => o.orderStatus === 'delivered').length;
  const pending = orders.filter(o => ['placed', 'confirmed', 'processing', 'shipped'].includes(o.orderStatus)).length;

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: '#f0f4f8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: '#64748b' }}>
        ⏳ Loading...
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', fontFamily: 'system-ui, sans-serif' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #004080, #002050)', padding: '28px 32px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: '800', color: '#ffcc00' }}>LUMOTIX BD</h1>
            <p style={{ margin: '6px 0 0', color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
              👋 Welcome back, <strong style={{ color: 'white' }}>{user?.name}</strong>!
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/products" style={{ padding: '8px 16px', background: '#ffcc00', color: '#004080', borderRadius: '8px', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>
              🛒 Shop More
            </Link>
            <Link to="/" style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '14px', border: '1px solid rgba(255,255,255,0.2)' }}>
              ← Home
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Total Orders', value: orders.length, icon: '📦', color: '#004080', bg: '#e8f0fe' },
            { label: 'Active Orders', value: pending, icon: '🚚', color: '#d97706', bg: '#fef3c7' },
            { label: 'Delivered', value: delivered, icon: '✅', color: '#059669', bg: '#d1fae5' },
          ].map((stat, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '56px', height: '56px', background: stat.bg, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: 0 }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Total Spent Banner */}
        <div style={{ background: 'linear-gradient(135deg, #004080, #0060c0)', borderRadius: '16px', padding: '20px 28px', marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginBottom: '4px' }}>Total Amount Spent</div>
            <div style={{ color: '#ffcc00', fontSize: '32px', fontWeight: '800' }}>৳ {totalSpent.toLocaleString()}</div>
          </div>
          <div style={{ fontSize: '48px' }}>💳</div>
        </div>

        {/* Orders List */}
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '16px' }}>
          📋 My Orders ({orders.length})
        </h2>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', fontSize: '16px' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>⏳</div>
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🛒</div>
            <h3 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '8px' }}>No orders yet!</h3>
            <p style={{ color: '#64748b', marginBottom: '24px' }}>You haven't placed any orders. Start shopping now!</p>
            <Link to="/products" style={{ padding: '12px 28px', background: '#ffcc00', color: '#004080', borderRadius: '10px', textDecoration: 'none', fontWeight: '700', fontSize: '15px' }}>
              Browse Products →
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {orders.map((order) => (
              <div key={order._id} style={{ background: 'white', borderRadius: '16px', padding: '20px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: `1px solid ${STATUS_COLORS[order.orderStatus]}30` }}>

                {/* Order Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <span style={{ fontSize: '13px', color: '#94a3b8', fontFamily: 'monospace', fontWeight: '600' }}>
                      Order #{order._id.slice(-8).toUpperCase()}
                    </span>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                      📅 {new Date(order.createdAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', background: `${STATUS_COLORS[order.orderStatus]}15`, color: STATUS_COLORS[order.orderStatus], border: `1px solid ${STATUS_COLORS[order.orderStatus]}30` }}>
                      {STATUS_ICONS[order.orderStatus]} {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                    </span>
                    <span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', background: order.paymentMethod === 'cod' ? '#f0f9ff' : '#f0fdf4', color: order.paymentMethod === 'cod' ? '#0369a1' : '#15803d', border: `1px solid ${order.paymentMethod === 'cod' ? '#bae6fd' : '#bbf7d0'}` }}>
                      {order.paymentMethod === 'cod' ? '💵 COD' : '💳 Online'}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '14px 16px', marginBottom: '14px' }}>
                  {order.items.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < order.items.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src="/logo.jpeg" alt={item.product} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: '600', color: '#1e293b', fontSize: '14px' }}>{item.product}</div>
                          <div style={{ color: '#64748b', fontSize: '12px' }}>Qty: {item.quantity} × ৳{item.price}</div>
                        </div>
                      </div>
                      <span style={{ fontWeight: '700', color: '#004080' }}>৳{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    📍 {order.delivery.city} — {order.delivery.name} — {order.delivery.phone}
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span style={{ fontWeight: '800', fontSize: '18px', color: '#004080' }}>৳ {order.total}</span>
                    <button onClick={() => setSelected(order)}
                      style={{ padding: '8px 16px', background: '#004080', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>
                      Details
                    </button>
                    {['placed', 'confirmed'].includes(order.orderStatus) && (
                      <button onClick={() => cancelOrder(order._id)} disabled={cancelling}
                        style={{ padding: '8px 16px', background: '#fff0f0', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                {order.orderStatus !== 'cancelled' && (
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      {['placed', 'confirmed', 'processing', 'shipped', 'delivered'].map((s, i) => (
                        <div key={s} style={{ textAlign: 'center', flex: 1 }}>
                          <div style={{ width: '28px', height: '28px', borderRadius: '50%', margin: '0 auto 4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', background: ['placed', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.orderStatus) >= i ? STATUS_COLORS[s] : '#e2e8f0', transition: 'all 0.3s' }}>
                            {['placed', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.orderStatus) >= i ? '✓' : ''}
                          </div>
                          <div style={{ fontSize: '10px', color: ['placed', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.orderStatus) >= i ? STATUS_COLORS[s] : '#94a3b8', fontWeight: '600', textTransform: 'capitalize' }}>
                            {s}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={() => setSelected(null)}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '32px', maxWidth: '520px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' }}
            onClick={e => e.stopPropagation()}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ margin: 0, color: '#004080', fontSize: '20px' }}>
                Order #{selected._id.slice(-8).toUpperCase()}
              </h2>
              <button onClick={() => setSelected(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', fontSize: '18px' }}>✕</button>
            </div>

            <div style={{ background: `${STATUS_COLORS[selected.orderStatus]}10`, border: `1px solid ${STATUS_COLORS[selected.orderStatus]}30`, borderRadius: '12px', padding: '14px 16px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>{STATUS_ICONS[selected.orderStatus]}</span>
              <div>
                <div style={{ fontWeight: '700', color: STATUS_COLORS[selected.orderStatus], fontSize: '15px', textTransform: 'capitalize' }}>
                  {selected.orderStatus}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  {selected.orderStatus === 'placed' && 'Your order has been placed. Waiting for confirmation.'}
                  {selected.orderStatus === 'confirmed' && 'Your order is confirmed and being prepared.'}
                  {selected.orderStatus === 'processing' && 'Your order is being processed.'}
                  {selected.orderStatus === 'shipped' && 'Your order is on the way!'}
                  {selected.orderStatus === 'delivered' && 'Your order has been delivered. Enjoy!'}
                  {selected.orderStatus === 'cancelled' && 'This order has been cancelled.'}
                </div>
              </div>
            </div>

            <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px', color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Delivery Details</h4>
              <div style={{ display: 'grid', gap: '6px', fontSize: '14px' }}>
                <div><span style={{ color: '#94a3b8' }}>Name: </span><strong>{selected.delivery.name}</strong></div>
                <div><span style={{ color: '#94a3b8' }}>Phone: </span><strong>{selected.delivery.phone}</strong></div>
                <div><span style={{ color: '#94a3b8' }}>Address: </span><strong>{selected.delivery.address}</strong></div>
                <div><span style={{ color: '#94a3b8' }}>City: </span><strong>{selected.delivery.city}</strong></div>
                {selected.delivery.notes && <div><span style={{ color: '#94a3b8' }}>Notes: </span><strong>{selected.delivery.notes}</strong></div>}
              </div>
            </div>

            <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px', color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Items Ordered</h4>
              {selected.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < selected.items.length - 1 ? '1px solid #e2e8f0' : 'none', fontSize: '14px' }}>
                  <span>{item.product} × {item.quantity}</span>
                  <strong style={{ color: '#004080' }}>৳{item.price * item.quantity}</strong>
                </div>
              ))}
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>
                  <span>Subtotal</span><span>৳{selected.subtotal}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>
                  <span>Delivery Charge</span><span>৳{selected.shippingCharge}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '16px' }}>
                  <span>Total</span><span style={{ color: '#004080' }}>৳{selected.total}</span>
                </div>
              </div>
            </div>

            {['placed', 'confirmed'].includes(selected.orderStatus) && (
              <button onClick={() => cancelOrder(selected._id)} disabled={cancelling}
                style={{ width: '100%', padding: '12px', background: '#fff0f0', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '15px' }}>
                {cancelling ? 'Cancelling...' : '❌ Cancel This Order'}
              </button>
            )}

            <div style={{ marginTop: '12px', textAlign: 'center', fontSize: '12px', color: '#94a3b8' }}>
              Ordered on {new Date(selected.createdAt).toLocaleString()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;