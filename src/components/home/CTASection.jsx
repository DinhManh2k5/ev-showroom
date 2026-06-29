import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTestDrive } from '../../context/TestDriveContext';
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/animations';

const CTASection = ({
  title = 'Sẵn sàng cho hành trình điện hoá?',
  description = 'Đăng ký lái thử miễn phí ngay hôm nay và cảm nhận sự khác biệt cùng VELTRA.',
}) => {
  const { openTestDrive } = useTestDrive();

  return (
    <section className="relative section-pad overflow-hidden bg-electric-500">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-charge/20 blur-3xl" />

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 container-page text-center text-white max-w-2xl mx-auto"
      >
        <motion.h2 variants={fadeUp} className="heading-lg mb-4">
          {title}
        </motion.h2>
        <motion.p variants={fadeUp} className="text-white/80 mb-9">
          {description}
        </motion.p>
        <motion.div variants={fadeUp}>
          <button onClick={() => openTestDrive()} className="inline-flex items-center gap-2 bg-white text-electric-600 font-medium px-7 py-3.5 rounded-full hover:bg-surface-alt transition-colors">
            Đăng ký lái thử ngay <ArrowRight size={16} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTASection;
