import { createContext, useContext, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [emailQueue, setEmailQueue] = useState([]);

  const sendEmail = useCallback((type, data) => {
    const emailTemplates = {
      orderConfirmation: {
        subject: `Order Confirmation - ${data.orderId}`,
        body: `Dear ${data.customerName},\n\nYour order ${data.orderId} has been confirmed!\n\nOrder Total: ₹${data.total}\nItems: ${data.items}\n\nThank you for shopping with First Rain!`
      },
      orderShipped: {
        subject: `Your Order has been Shipped - ${data.orderId}`,
        body: `Dear ${data.customerName},\n\nGreat news! Your order ${data.orderId} has been shipped.\n\nTracking: ${data.tracking}\n\nExpected delivery: 3-5 business days`
      },
      orderDelivered: {
        subject: `Order Delivered - ${data.orderId}`,
        body: `Dear ${data.customerName},\n\nYour order ${data.orderId} has been delivered!\n\nWe hope you enjoy your purchase. Please leave a review!\n\nThank you for shopping with First Rain!`
      },
      welcome: {
        subject: 'Welcome to First Rain!',
        body: `Dear ${data.name},\n\nWelcome to First Rain (ಮುಂಗಾರು ಮಳೆ)!\n\nStart exploring our collection of Indian ethnic wear.\n\nHappy Shopping!`
      }
    };

    const template = emailTemplates[type];
    if (template) {
      setEmailQueue(prev => [...prev, { type, ...template, to: data.email, sentAt: new Date() }]);
      toast.success(`📧 Email sent: ${template.subject}`);
    }
  }, []);

  return (
    <NotificationContext.Provider value={{ sendEmail, emailQueue }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);
