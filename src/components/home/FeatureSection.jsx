import { motion } from 'framer-motion';
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations';

const FeatureSection = ({ eyebrow, title, description, items, dark = false }) => (
  <section className={`section-pad ${dark ? 'bg-ink text-white' : ''}`}>
    <div className="container-page">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <motion.p variants={fadeUp} className="eyebrow mb-4">
          {eyebrow}
        </motion.p>
        <motion.h2 variants={fadeUp} className="heading-lg mb-4">
          {title}
        </motion.h2>
        {description && (
          <motion.p variants={fadeUp} className={dark ? 'text-white/60' : 'body-muted'}>
            {description}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className={`p-6 rounded-2xl border transition-colors ${
              dark
                ? 'border-white/10 bg-white/5 hover:border-charge/50'
                : 'border-ink/8 dark:border-white/8 bg-white dark:bg-surface-dark hover:border-electric-500/50 shadow-card dark:shadow-cardDark'
            }`}
          >
            <div
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-5 ${
                dark ? 'bg-charge/15 text-charge' : 'bg-electric-50 dark:bg-electric-500/15 text-electric-500'
              }`}
            >
              <item.icon size={20} />
            </div>
            <h3 className="font-display font-semibold text-base mb-2">{item.title}</h3>
            <p className={`text-sm leading-relaxed ${dark ? 'text-white/60' : 'body-muted'}`}>{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeatureSection;
