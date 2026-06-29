import { motion } from 'framer-motion';
import NewsCard from './NewsCard';
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations';

const NewsGrid = ({ articles }) => (
  <motion.div
    variants={staggerContainer(0.1)}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
  >
    {articles.map((article) => (
      <motion.div key={article.id} variants={fadeUp}>
        <NewsCard article={article} />
      </motion.div>
    ))}
  </motion.div>
);

export default NewsGrid;
