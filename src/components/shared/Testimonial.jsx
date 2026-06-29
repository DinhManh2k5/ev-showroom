import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations';

const Testimonial = ({ testimonials }) => (
  <motion.div
    variants={staggerContainer(0.1)}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
  >
    {testimonials.map((t) => (
      <motion.div key={t.id} variants={fadeUp} className="card-surface p-6 flex flex-col">
        <Quote size={26} className="text-electric-500/30 mb-4" />
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className={i < t.rating ? 'fill-electric-500 text-electric-500' : 'text-ink/15 dark:text-white/15'} />
          ))}
        </div>
        <p className="text-sm leading-relaxed body-muted mb-6 flex-1">"{t.content}"</p>
        <div className="flex items-center gap-3 pt-4 border-t border-ink/8 dark:border-white/8">
          <img src={t.avatar} alt={t.name} loading="lazy" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="font-medium text-sm">{t.name}</p>
            <p className="text-xs body-muted">{t.location} · {t.carName}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </motion.div>
);

export default Testimonial;
