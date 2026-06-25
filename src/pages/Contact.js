import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

function Contact() {
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/mrewevyj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="contact-title">We would love<br />to hear from you</h1>
        </motion.div>
      </div>

      <div className="contact-body">
        <motion.div
          className="contact-form-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {status === 'success' ? (
            <div className="contact-success">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <h3>Message sent</h3>
              <p>Thank you for reaching out. We will get back to you within 1 to 2 business days.</p>
              <button onClick={() => setStatus('idle')} className="contact-reset">Send another message</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="John Smith" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} required placeholder="Order inquiry, feedback, wholesale..." />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Tell us how we can help..." rows="6" />
              </div>
              {status === 'error' && <p className="form-error">Something went wrong. Please try again.</p>}
              <button type="submit" className="contact-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="info-block">
            <p className="info-label">Customer Support</p>
            <p className="info-value">hello@artisticcoffeehouse.com</p>
          </div>
          <div className="info-block">
            <p className="info-label">Response Time</p>
            <p className="info-value">1 to 2 business days</p>
          </div>
          <div className="info-block">
            <p className="info-label">Support Hours</p>
            <p className="info-value">Monday to Friday, 9am to 5pm EST</p>
          </div>
          <div className="info-block">
            <p className="info-label">Wholesale Inquiries</p>
            <p className="info-value">wholesale@artisticcoffeehouse.com</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
