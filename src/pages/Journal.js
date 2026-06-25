import { motion } from 'framer-motion';
import './Journal.css';

const articles = [
  {
    id: 1,
    category: 'Origin',
    title: 'Ethiopia: Where Coffee Was Born',
    excerpt: 'The forests of Kaffa in southwest Ethiopia are where Coffea arabica first grew wild. Understanding the birthplace of coffee helps explain why Ethiopian beans taste like nothing else in the world.',
    date: 'June 12, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
  },
  {
    id: 2,
    category: 'Brewing',
    title: 'Why Your Grind Size Changes Everything',
    excerpt: 'Inspired by James Hoffmann\'s approach to home brewing, this guide breaks down how grind size affects extraction, flavor clarity, and why most home brewers are grinding wrong.',
    date: 'May 28, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  },
  {
    id: 3,
    category: 'Roasting',
    title: 'Light vs Dark: The Roast Level Debate',
    excerpt: 'Dark roast is not stronger coffee. Light roast is not weaker. The roast level changes the character of a bean entirely. Here is what actually happens inside the drum and why it matters in your cup.',
    date: 'May 10, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
  },
  {
    id: 4,
    category: 'Processing',
    title: 'Natural vs Washed: How Processing Shapes Flavor',
    excerpt: 'The same bean processed two different ways can taste completely different in the cup. This is one of the most important and least understood aspects of specialty coffee.',
    date: 'April 22, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
  },
  {
    id: 5,
    category: 'Brewing',
    title: 'The Case for the French Press',
    excerpt: 'Often dismissed as old fashioned, the French press is one of the most forgiving and rewarding brew methods available. When done right, it produces a cup with remarkable body and complexity.',
    date: 'April 5, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80',
  },
  {
    id: 6,
    category: 'Origin',
    title: 'Colombia\'s Coffee Triangle: Altitude and Flavor',
    excerpt: 'The Eje Cafetero region sits between 1200 and 2000 metres above sea level. That altitude slows the cherry\'s development, concentrating sugars and producing the clean, balanced profile Colombia is known for.',
    date: 'March 18, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80',
  },
];


function Journal() {
  return (
    <div className="journal-page">
      <div className="journal-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="journal-label">The Journal</p>
          <h1 className="journal-title">Stories, guides,<br />and the science of coffee</h1>
        </motion.div>
      </div>

      <div className="journal-body">
        <div className="journal-grid">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              className={`journal-card ${index === 0 ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="journal-card-image">
                <img src={article.image} alt={article.title} />
                <span className="journal-category">{article.category}</span>
              </div>
              <div className="journal-card-body">
                <div className="journal-meta">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="journal-card-title">{article.title}</h2>
                <p className="journal-card-excerpt">{article.excerpt}</p>
                <span className="journal-read-more">Read Article</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Journal;
