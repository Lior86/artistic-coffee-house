import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useEffect } from 'react';
import './OrderConfirmation.css';

function OrderConfirmation() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="confirmation-page">
      <motion.div
        className="confirmation-box"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="confirmation-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <p className="section-label">Order Confirmed</p>
        <h1 className="confirmation-title">Thank you for your order</h1>
        <p className="confirmation-text">Your coffee is being roasted fresh and will ship within 48 hours. You will receive a confirmation email with your tracking details shortly.</p>
        <div className="confirmation-divider" />
        <div className="confirmation-details">
          <div className="detail-item">
            <span className="detail-label">Roasted to order</span>
            <span className="detail-value">Within 24 hours</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Estimated delivery</span>
            <span className="detail-value">3 to 5 business days</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Packaging</span>
            <span className="detail-value">Resealable valve bag</span>
          </div>
        </div>
        <Link to="/shop" className="confirmation-btn">Continue Shopping</Link>
      </motion.div>
    </div>
  );
}

export default OrderConfirmation;
