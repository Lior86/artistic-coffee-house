import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout() {
  const { cartItems, totalItems } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', address: '', city: '', province: '', postal: '',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  });
  const [loading, setLoading] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 8.99 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/order-confirmation');
    }, 1800);
  };

  if (totalItems === 0) {
    return (
      <div className="checkout-empty">
        <p className="section-label">Checkout</p>
        <h2>Your cart is empty</h2>
        <p>Add some products before checking out.</p>
        <button onClick={() => navigate('/shop')} className="back-to-shop">Browse the Shop</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <motion.div
        className="checkout-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="checkout-left">
          <p className="section-label">Checkout</p>
          <h1 className="checkout-title">Complete Your Order</h1>

          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>Shipping Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="John" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Smith" />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input name="address" value={form.address} onChange={handleChange} required placeholder="123 Main St" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} required placeholder="Toronto" />
                </div>
                <div className="form-group">
                  <label>Province</label>
                  <input name="province" value={form.province} onChange={handleChange} required placeholder="ON" />
                </div>
                <div className="form-group">
                  <label>Postal Code</label>
                  <input name="postal" value={form.postal} onChange={handleChange} required placeholder="M5V 2T6" />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Details</h3>
              <div className="stripe-notice">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                Secured by Stripe
              </div>
              <div className="form-group">
                <label>Name on Card</label>
                <input name="cardName" value={form.cardName} onChange={handleChange} required placeholder="John Smith" />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input name="cardNumber" value={form.cardNumber} onChange={handleChange} required placeholder="4242 4242 4242 4242" maxLength="19" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input name="expiry" value={form.expiry} onChange={handleChange} required placeholder="MM/YY" maxLength="5" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input name="cvv" value={form.cvv} onChange={handleChange} required placeholder="123" maxLength="4" />
                </div>
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? 'Processing...' : `Place Order — $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="checkout-right">
          <h3 className="order-summary-title">Order Summary</h3>
          <div className="order-items">
            {cartItems.map(item => (
              <div key={item.id} className="order-item">
                <div className="order-item-info">
                  <span className="order-item-name">{item.name}</span>
                  <span className="order-item-qty">x{item.quantity}</span>
                </div>
                <span className="order-item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="order-totals">
            <div className="order-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="order-row">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="order-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Checkout;
