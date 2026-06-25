import { motion } from 'framer-motion';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="about-label">Our Story</p>
          <h1 className="about-title">Coffee as a craft.<br />Not a commodity.</h1>
        </motion.div>
      </div>

      <div className="about-body">
        <div className="about-section">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Who We Are</p>
            <h2>Built on obsession with the perfect cup</h2>
            <p>The Artistic Coffee House started with a simple belief: great coffee deserves to be treated like great art. Every origin has a story. Every roast has a character. Every cup is a moment worth slowing down for.</p>
            <p>We source directly from small farms across Ethiopia, Colombia, Sumatra, and beyond. We work only with growers who share our commitment to quality and sustainability. Every relationship we build at origin is long term, because great coffee requires trust on both sides.</p>
            <p>We roast in small batches and ship within 48 hours of roasting so what arrives at your door is as fresh as it gets. No warehouse shelves, no sitting in a distribution centre for weeks. From the roaster to your doorstep, fast.</p>
            <p>We believe the best cup of coffee you have ever had is still ahead of you. That is what drives everything we do.</p>
          </motion.div>
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80" alt="Coffee being poured" />
          </motion.div>
        </div>

        <div className="about-values">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="section-label">What We Stand For</p>
            <h2>Three principles guide everything we do</h2>
          </motion.div>
          <div className="values-grid">
            {[
              { title: 'Transparency', body: 'We share the farm, the region, the altitude, and the process for every single coffee we sell. No mystery, no marketing fluff.' },
              { title: 'Freshness', body: 'Every order is roasted to order and shipped within 48 hours. Stale coffee is a compromise we refuse to make.' },
              { title: 'Craft', body: 'Small batches. Careful hands. Every roast profile is dialed in with precision so the bean reaches its full potential.' },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                className="value-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="value-number">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
