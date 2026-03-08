import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Truck, Package, Clock } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { formatPrice } from '../utils/currency';

export default function OrderDetail() {
  const { id } = useParams();
  const { getOrder } = useOrders();
  const order = getOrder(id);

  if (!order) {
    return (
      <div className="order-detail-page">
        <Link to="/orders" className="back-link">
          <ArrowLeft size={18} /> Back to Orders
        </Link>
        <h2>Order not found</h2>
      </div>
    );
  }

  const statusSteps = [
    { key: 'confirmed', label: 'Order Confirmed', icon: Check },
    { key: 'processing', label: 'Processing', icon: Package },
    { key: 'shipped', label: 'Shipped', icon: Truck },
    { key: 'delivered', label: 'Delivered', icon: Clock }
  ];

  const getCurrentStep = () => {
    const statusMap = { confirmed: 0, processing: 1, shipped: 2, delivered: 3 };
    return statusMap[order.status] || 0;
  };

  const currentStep = getCurrentStep();

  return (
    <div className="order-detail-page">
      <Link to="/orders" className="back-link">
        <ArrowLeft size={18} /> Back to Orders
      </Link>

      <div className="order-detail-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display', color: 'var(--primary)' }}>{order.id}</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <span className={`order-status ${order.status}`} style={{ fontSize: '1rem', padding: '8px 20px' }}>
            {order.status}
          </span>
        </div>

        <div className="order-timeline">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStep;
            return (
              <div key={step.key} className={`timeline-step ${isCompleted ? 'completed' : ''}`}>
                <div className="timeline-dot">
                  <Icon size={16} />
                </div>
                <span className="timeline-label">{step.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="order-detail-card">
        <h2 style={{ marginBottom: '20px' }}>Order Items</h2>
        {order.items.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '15px', padding: '15px 0', borderBottom: '1px solid var(--border)' }}>
            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
            <div style={{ flex: 1 }}>
              <h3>{item.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Size: {item.size} | Color: {item.color}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Qty: {item.quantity}</p>
            </div>
            <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
        
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '250px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span>Shipping</span>
              <span>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', fontWeight: '700', fontSize: '1.2rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="order-detail-card">
        <h2 style={{ marginBottom: '20px' }}>Shipping Address</h2>
        <p>{order.shippingAddress?.name}</p>
        <p style={{ color: 'var(--text-secondary)' }}>{order.shippingAddress?.address}</p>
        <p style={{ color: 'var(--text-secondary)' }}>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zip}</p>
        <p style={{ color: 'var(--text-secondary)' }}>Phone: {order.shippingAddress?.phone}</p>
      </div>
    </div>
  );
}
