import { useState } from 'react';
import { useCart } from '../context/StoreContext';
import { useOrders } from '../context/OrderContext';
import { useNotification } from '../context/NotificationContext';
import { useUserProfile } from '../context/UserProfileContext';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, Lock, Wallet } from 'lucide-react';
import { formatPrice } from '../utils/currency';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { sendEmail } = useNotification();
  const { profile } = useUserProfile();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: profile.firstName || '',
    lastName: profile.lastName || '',
    email: profile.email || '',
    phone: profile.phone || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: '',
    bankName: ''
  });

  const shipping = cartTotal > 2000 ? 0 : 150;
  const total = cartTotal + shipping;

  const validate = () => {
    if (!formData.firstName.trim()) return false;
    if (!formData.lastName.trim()) return false;
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return false;
    if (!formData.phone.match(/^\d{10,}$/)) return false;
    if (!formData.address.trim()) return false;
    if (!formData.city.trim()) return false;
    if (!formData.state.trim()) return false;
    if (!formData.zip.match(/^\d{5,6}$/)) return false;
    
    if (paymentMethod === 'card') {
      if (!formData.cardName.trim()) return false;
      if (!formData.cardNumber.match(/^\d{16}$/)) return false;
      if (!formData.expiry.match(/^\d{2}\/\d{2}$/)) return false;
      if (!formData.cvv.match(/^\d{3,4}$/)) return false;
    } else if (paymentMethod === 'upi') {
      if (!formData.upiId.match(/^[a-zA-Z0-9@.-]+$/)) return false;
    } else if (paymentMethod === 'netbanking') {
      if (!formData.bankName) return false;
    }
    
    return true;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setErrors(true);
      return;
    }

    setProcessing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    const order = createOrder({
      items: cart,
      subtotal: cartTotal,
      shipping,
      total,
      shippingAddress: {
        name: `${formData.firstName} ${formData.lastName}`,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        phone: formData.phone
      },
      paymentMethod
    });

    sendEmail('orderConfirmation', {
      orderId: order.id,
      customerName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      total: total.toLocaleString('en-IN'),
      items: cart.map(i => i.name).join(', ')
    });

    setProcessing(false);
    setSubmitted(true);
    clearCart();
  };

  if (cart.length === 0 && !submitted) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="order-success">
        <CheckCircle size={64} color="#27ae60" />
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Check your email for order confirmation.</p>
        <Link to="/orders" className="shop-btn">View Orders</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-section">
          <h2>Shipping Information</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="1234567890" />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} />
          </div>

          <div className="form-row three">
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>State</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>ZIP Code</label>
              <input type="text" name="zip" value={formData.zip} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="payment-section">
          <h2>Payment Method</h2>
          
          <div className="payment-methods">
            <div 
              className={`payment-method ${paymentMethod === 'card' ? 'selected' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              <CreditCard size={24} />
              <p>Credit/Debit Card</p>
            </div>
            <div 
              className={`payment-method ${paymentMethod === 'upi' ? 'selected' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              <Wallet size={24} />
              <p>UPI</p>
            </div>
            <div 
              className={`payment-method ${paymentMethod === 'netbanking' ? 'selected' : ''}`}
              onClick={() => setPaymentMethod('netbanking')}
            >
              <CreditCard size={24} />
              <p>Net Banking</p>
            </div>
          </div>

          {paymentMethod === 'card' && (
            <>
              <div className="form-group">
                <label>Name on Card</label>
                <input type="text" name="cardName" value={formData.cardName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="1234567890123456" maxLength={16} />
              </div>
              <div className="card-inputs">
                <div className="form-group">
                  <label>Expiry</label>
                  <input type="text" name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" maxLength={4} />
                </div>
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <div className="form-group">
              <label>UPI ID</label>
              <input type="text" name="upiId" value={formData.upiId} onChange={handleChange} placeholder="yourname@upi" />
            </div>
          )}

          {paymentMethod === 'netbanking' && (
            <div className="form-group">
              <label>Select Bank</label>
              <select name="bankName" value={formData.bankName} onChange={handleChange}>
                <option value="">Select Bank</option>
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
                <option value="kotak">Kotak Mahindra</option>
              </select>
            </div>
          )}

          <div className="secure-payment">
            <Lock size={20} />
            <span>Secure payment powered by First Rain Pay</span>
          </div>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.map(item => (
            <div key={`${item.id}-${item.size}-${item.color}`} className="summary-item">
              <span>{item.name} ({item.size}) x {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button type="submit" className="place-order-btn" disabled={processing}>
            {processing ? 'Processing...' : `Pay ${formatPrice(total)}`}
          </button>
        </div>
      </form>
    </div>
  );
}
