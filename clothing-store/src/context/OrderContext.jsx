import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

const generateOrderId = () => 'ORD-' + Date.now().toString(36).toUpperCase();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('userOrders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('userOrders', JSON.stringify(orders));
  }, [orders]);

  const createOrder = (orderData) => {
    const newOrder = {
      id: generateOrderId(),
      ...orderData,
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: new Date().toISOString(),
      timeline: [
        { status: 'Order Placed', date: new Date().toISOString(), completed: true },
        { status: 'Payment Confirmed', date: new Date().toISOString(), completed: true },
        { status: 'Processing', date: null, completed: false },
        { status: 'Shipped', date: null, completed: false },
        { status: 'Delivered', date: null, completed: false }
      ]
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const timeline = order.timeline.map(item => {
          if (item.status === status) {
            return { ...item, completed: true, date: new Date().toISOString() };
          }
          return item;
        });
        return { ...order, status, timeline };
      }
      return order;
    }));
  };

  const getOrder = (orderId) => orders.find(o => o.id === orderId);

  const getAllOrders = () => orders;

  const getOrderStats = () => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === 'delivered').length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pending = orders.filter(o => o.status !== 'delivered').length;
    return { total, delivered, totalRevenue, pending };
  };

  return (
    <OrderContext.Provider value={{ orders, createOrder, updateOrderStatus, getOrder, getAllOrders, getOrderStats }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => useContext(OrderContext);
