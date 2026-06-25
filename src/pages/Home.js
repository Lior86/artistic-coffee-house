import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Home.css';

const featuredProducts = [
  {
    id: 1,
    name: 'Ethiopian Yirgacheffe',
    price: 22.00,
    weight: '250g',
    description: 'Bright and floral with notes of jasmine and citrus.',
    category: 'Single Origin',
    image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&q=80',
  },
  {
    id: 2,
    name: 'House Blend',
    price: 18.00,
    weight: '250g',
    description: 'A balanced everyday blend with chocolate and caramel notes.',
    category: 'Blend',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
  },
  {
    id: 3,
    name: 'Sumatra Dark Roast',
    price: 20.00,
    weight: '250g',
    description: 'Full-bodied and earthy with a smooth, lingering finish.',
    category: 'Single Origin',
    image: 'https://images.pexels.com/photos/5214207/pexels-photo-5214207.jpeg?w=600&q=80',
  },
];

function Home() {
  const { addToCart } = useCart();

  return (
    <div className="home">
      <section className="hero">

        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/20534645-uhd_3840_2160_24fps.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="hero-label">Specialty Coffee</p>
          <h1 className="hero-title">The Artistic<br />Coffee House</h1>
          <p className="hero-subtitle">Sourced with intention. Roasted with care. Delivered to your door.</p>
          <Link to="/shop" className="hero-btn">Shop Now</Link>
        </motion.div>
      </section>

      <section className="featured">
        <motion.div
          className="featured-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Featured</p>
          <h2>Our Best Sellers</h2>
        </motion.div>

        <div className="featured-grid">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="product-card-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-card-body">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="featured-cta">
          <Link to="/shop" className="view-all-btn">View All Products</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;