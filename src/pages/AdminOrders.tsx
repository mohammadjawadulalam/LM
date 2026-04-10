import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
  user: { name: string; email: string; phone: string };
}

const STATUS_COLORS: Record<string, string> = {
  placed: '#f59e0b', confirmed: '#3b82f6', processing: '#8b5cf6',
  shipped: '#06b6d4', delivered: '#10b981', cancelled: '#ef4444',
};
const PAY_COLORS: Record<string, string> = {
  pending: '#f59e0b', paid: '#10b981', failed: '#ef4444', refunded: '#8b5cf6',
};

const AdminOrders: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch fresh user from backend to check role
    fetch(`${API}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(data => {
        if (data.success && data.user.role === 'admin') {
          setAuthorized(true);
          fetchOrders(token);
        } else {
          navigate('/');
        }
      })
      .catch(() => navigate('/'));
  }, []);

  const fetchOrders = async (token?: string) => {
    setLoading(true);
    try {
      const t = token || localStorage.getItem('token');
      const res = await fetch(`${API}/admin/orders?limit=100`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      const data = await res.json();
      if (data.success) setOrders(data.orders);
    } catch { }
    setLoading(false);
  };

  const updateStatus = async (orderId: string, orderStatus: string) => {
    setUpdating(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API}/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus } : o));
        if (selected?._id === orderId) setSelected(prev => prev ? { ...prev, orderStatus } : null);
      }
    } catch { }
    setUpdating(false);
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.orderStatus === filter);
  const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.total, 0);

  if (!authorized) {
    return (
      <div style={{ minHeight: '100vh', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '18px' }}>
        Checking access...
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', fontFamily: 'system-ui, sans-serif' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #004080, #002050)', padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '800', color: '#ffcc00' }}>LUMOTIX BD</h1>
            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>Admin — Order Management</p>
          </div>
          <button onClick={() => navigate('/')} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
            ← Back to Site
          </button>
        </div>
      </div>

      <div style={{ padding: '24px 32px' }}>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total Orders', value: orders.length, icon: '📦', color: '#3b82f6' },
            { label: 'Pending', value: orders.filter(o => o.orderStatus === 'placed').length, icon: '⏳', color: '#f59e0b' },
            { label: 'Delivered', value: orders.filter(o => o.orderStatus === 'delivered').length, icon: '✅', color: '#10b981' },
            { label: 'Revenue (Paid)', value: `৳${totalRevenue}`, icon: '💰', color: '#ffcc00' },
          ].map((stat, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '20px' }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {['all', 'placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '8px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', background: filter === s ? '#ffcc00' : 'rgba(255,255,255,0.08)', color: filter === s ? '#004080' : '#cbd5e1', transition: 'all 0.2s' }}>
              {s.charAt(0).toUpperCase() + s.slice(1)} {s === 'all' ? `(${orders.length})` : `(${orders.filter(o => o.orderStatus === s).length})`}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.4)' }}>Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.4)' }}>No orders found.</div>
        ) : (
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', overflow: 'hidden' }}>
            {/* Table Header */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr 80px', padding: '12px 20px', background: 'rgba(255,255,255,0.05)', fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              <span>Order ID</span>
              <span>Customer</span>
              <span>Items</span>
              <span>Total</span>
              <span>Payment</span>
              <span>Status</span>
              <span>Action</span>
            </div>

            {/* Table Rows */}
            {filtered.map((order, i) => (
              <div key={order._id}
                style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr 80px', padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)', alignItems: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,204,0,0.05)')}
                onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)')}
              >
                <span style={{ fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace' }}>#{order._id.slice(-6).toUpperCase()}</span>

                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>{order.delivery.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>📞 {order.delivery.phone}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>📍 {order.delivery.city}</div>
                </div>

                <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                  {order.items.map((item, j) => (
                    <div key={j}>{item.product} ×{item.quantity}</div>
                  ))}
                </div>

                <span style={{ fontWeight: '700', color: '#ffcc00', fontSize: '15px' }}>৳{order.total}</span>

                <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700', background: `${PAY_COLORS[order.paymentStatus]}20`, color: PAY_COLORS[order.paymentStatus], textTransform: 'uppercase' }}>
                  {order.paymentMethod === 'cod' ? 'COD' : 'Online'} · {order.paymentStatus}
                </span>

                <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700', background: `${STATUS_COLORS[order.orderStatus]}20`, color: STATUS_COLORS[order.orderStatus], textTransform: 'uppercase' }}>
                  {order.orderStatus}
                </span>

                <button onClick={() => setSelected(order)}
                  style={{ padding: '6px 12px', background: '#004080', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={() => setSelected(null)}>
          <div style={{ background: '#1e293b', borderRadius: '16px', padding: '32px', maxWidth: '560px', width: '100%', border: '1px solid rgba(255,255,255,0.1)', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ margin: 0, color: '#ffcc00' }}>Order #{selected._id.slice(-6).toUpperCase()}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer' }}>✕</button>
            </div>

            {/* Customer Info */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px', color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Customer Details</h4>
              <div style={{ display: 'grid', gap: '8px' }}>
                <div><span style={{ color: '#64748b' }}>Name: </span><strong>{selected.delivery.name}</strong></div>
                <div><span style={{ color: '#64748b' }}>Phone: </span><strong>{selected.delivery.phone}</strong></div>
                <div><span style={{ color: '#64748b' }}>Address: </span><strong>{selected.delivery.address}</strong></div>
                <div><span style={{ color: '#64748b' }}>City: </span><strong>{selected.delivery.city}</strong></div>
                {selected.delivery.notes && <div><span style={{ color: '#64748b' }}>Notes: </span><strong>{selected.delivery.notes}</strong></div>}
              </div>
            </div>

            {/* Items */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px', color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Items</h4>
              {selected.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span>{item.product} × {item.quantity}</span>
                  <span style={{ color: '#ffcc00', fontWeight: '700' }}>৳{item.price * item.quantity}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ color: '#64748b' }}>Subtotal</span><span>৳{selected.subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                <span style={{ color: '#64748b' }}>Delivery</span><span>৳{selected.shippingCharge}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontWeight: '800', fontSize: '16px' }}>
                <span>Total</span><span style={{ color: '#ffcc00' }}>৳{selected.total}</span>
              </div>
            </div>

            {/* Update Status */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '16px' }}>
              <h4 style={{ margin: '0 0 12px', color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Update Order Status</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                  <button key={s} disabled={updating || selected.orderStatus === s}
                    onClick={() => updateStatus(selected._id, s)}
                    style={{ padding: '8px', borderRadius: '8px', border: 'none', cursor: selected.orderStatus === s ? 'default' : 'pointer', fontWeight: '600', fontSize: '12px', background: selected.orderStatus === s ? STATUS_COLORS[s] : 'rgba(255,255,255,0.08)', color: selected.orderStatus === s ? 'white' : '#94a3b8', textTransform: 'capitalize', opacity: updating ? 0.6 : 1 }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '16px', fontSize: '12px', color: '#475569', textAlign: 'center' }}>
              Ordered on {new Date(selected.createdAt).toLocaleString()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;