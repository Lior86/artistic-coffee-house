import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import './Shop.css';

const products = [
  { id: 1, name: 'Ethiopian Yirgacheffe', price: 22.00, weight: '250g', description: 'Bright and floral with notes of jasmine and citrus. A light roast that shines as a pour over.', category: 'Single Origin', image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&q=80', roast: 'Light' },
  { id: 2, name: 'House Blend', price: 18.00, weight: '250g', description: 'A balanced everyday blend with chocolate and caramel notes. Perfect for any brew method.', category: 'Blend', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80', roast: 'Medium' },
  { id: 3, name: 'Sumatra Dark Roast', price: 20.00, weight: '250g', description: 'Full-bodied and earthy with a smooth, lingering finish. Bold and rich in every cup.', category: 'Single Origin', image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&q=80', roast: 'Dark' },
  { id: 4, name: 'Colombian Supreme', price: 21.00, weight: '250g', description: 'Sweet and nutty with a hint of red fruit. A classic medium roast with broad appeal.', category: 'Single Origin', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80', roast: 'Medium' },
  { id: 5, name: 'Midnight Espresso', price: 24.00, weight: '250g', description: 'Intense and syrupy with dark chocolate and molasses. Pulled as espresso or cold brew.', category: 'Blend', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80', roast: 'Dark' },
  { id: 6, name: 'Decaf Swiss Water', price: 19.00, weight: '250g', description: 'All the complexity of a great cup with none of the caffeine. Chemical-free process.', category: 'Decaf', image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600&q=80', roast: 'Medium' },
];

const filters = ['All', 'Single Origin', 'Blend', 'Decaf'];

function Shop() {
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState('All');
  const [added, setAdded] = useState(null);

  const filtered = activeFilter === 'All'
    ? products
    : products.filter(p => p.category === activeFilter);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div className="shop-page">
      <div className="shop-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="shop-label">Our Collection</p>
          <h1 className="shop-title">The Full Menu</h1>
          <p className="shop-subtitle">Single origins, seasonal blends, and everything in between. All roasted to order.</p>
        </motion.div>
      </div>

      <div className="shop-filters">
        {filters.map(f => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="shop-grid">
        {filtered.map((product, index) => (
          <motion.div
            key={product.id}
            className="shop-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <div className="shop-card-image">
              <img src={product.image} alt={product.name} />
              <span className="roast-badge">{product.roast} Roast</span>
            </div>
            <div className="shop-card-body">
              <p className="shop-card-category">{product.category}</p>
              <h3 className="shop-card-name">{product.name}</h3>
              <p className="shop-card-description">{product.description}</p>
              <div className="shop-card-footer">
                <div className="shop-card-meta">
                  <span className="shop-card-price">${product.price.toFixed(2)}</span>
                  <span className="shop-card-weight">{product.weight}</span>
                </div>
                <button
                  className={`shop-add-btn ${added === product.id ? 'added' : ''}`}
                  onClick={() => handleAdd(product)}
                >
                  {added === product.id ? 'Added!' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
