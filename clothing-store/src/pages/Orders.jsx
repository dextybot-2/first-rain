import { Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { formatPrice } from '../utils/currency';

export default function Orders() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <h1>My Orders</h1>
        <div className="cart-empty">
          <Package size={64} strokeWidth={1} />
          <h2>No orders yet</h2>
          <p>Start shopping to see your orders here!</p>
          <Link to="/products" className="shop-btn">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <div>
              <span className="order-id">{order.id}</span>
              <span className="order-date" style={{ marginLeft: '15px', color: 'var(--text-secondary)' }}>
                {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <span className={`order-status ${order.status}`}>{order.status}</span>
          </div>
          
          <div className="order-items">
            {order.items.slice(0, 4).map((item, idx) => (
              <img key={idx} src={item.image} alt={item.name} />
            ))}
            {order.items.length > 4 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', borderRadius: '8px', width: '60px', height: '60px' }}>
                +{order.items.length - 4}
              </div>
            )}
          </div>
          
          <div className="order-footer">
            <span className="order-total">{formatPrice(order.total)}</span>
            <Link to={`/orders/${order.id}`} className="view-details-btn">
              View Details <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
