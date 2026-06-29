import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { formatDate } from '../../utils/formatPrice';
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations';

const PromotionSection = ({ promotions }) => (
  <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
    <div className="container-page">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="eyebrow mb-3">Ưu đãi đang áp dụng</p>
          <h2 className="heading-lg">Khuyến mãi nổi bật</h2>
        </div>
        <Link to="/khuyen-mai" className="btn-ghost">
          Xem tất cả ưu đãi <ArrowRight size={15} />
        </Link>
      </div>

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {promotions.map((promo) => (
          <motion.div key={promo.id} variants={fadeUp} className="card-surface overflow-hidden group">
            <div className="relative aspect-[16/7] overflow-hidden">
              <img
                src={promo.banner}
                alt={promo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="font-display font-semibold text-lg text-white">{promo.title}</h3>
              </div>
            </div>
            <div className="p-5">
              <p className="body-muted text-sm leading-relaxed mb-4">{promo.summary}</p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs body-muted readout">
                  <CalendarDays size={14} />
                  {formatDate(promo.startDate)} - {formatDate(promo.endDate)}
                </span>
                <Link to="/khuyen-mai" className="btn-ghost text-sm">
                  Nhận ưu đãi
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default PromotionSection;
