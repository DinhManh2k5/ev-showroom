import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { formatDate } from '../../utils/formatPrice';

const NewsCard = ({ article }) => (
  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="card-surface overflow-hidden group flex flex-col h-full">
    <Link to={`/tin-tuc/${article.slug}`} className="block aspect-[16/10] overflow-hidden">
      <img
        src={article.thumbnail}
        alt={article.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </Link>
    <div className="p-5 flex flex-col flex-1">
      <span className="flex items-center gap-1.5 text-xs body-muted readout mb-3">
        <CalendarDays size={13} />
        {formatDate(article.date)}
      </span>
      <Link to={`/tin-tuc/${article.slug}`}>
        <h3 className="font-display font-semibold text-base leading-snug mb-2 hover:text-electric-500 transition-colors line-clamp-2">
          {article.title}
        </h3>
      </Link>
      <p className="text-sm body-muted leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
      <Link to={`/tin-tuc/${article.slug}`} className="btn-ghost text-sm mt-auto">
        Đọc tiếp <ArrowRight size={14} />
      </Link>
    </div>
  </motion.div>
);

export default NewsCard;
