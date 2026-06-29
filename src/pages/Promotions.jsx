import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import { promotions } from '../data/promotions';
import { formatDate } from '../utils/formatPrice';
import { useTestDrive } from '../context/TestDriveContext';
import { staggerContainer, fadeUp, viewportOnce } from '../utils/animations';

const Promotions = () => {
  const { openTestDrive } = useTestDrive();

  return (
    <>
      <Seo title="Khuyến mãi" description="Các chương trình ưu đãi, khuyến mãi mới nhất khi mua xe điện VELTRA." />
      <div className="container-page pt-8">
        <Breadcrumb items={[{ label: 'Khuyến mãi' }]} />
      </div>

      <section className="container-page pb-20">
        <div className="mb-10">
          <p className="eyebrow mb-3">Ưu đãi VELTRA</p>
          <h1 className="heading-lg">Chương trình khuyến mãi</h1>
        </div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 lg:grid-cols-2 gap-7"
        >
          {promotions.map((promo) => (
            <motion.div key={promo.id} variants={fadeUp} className="card-surface overflow-hidden">
              <div className="aspect-[16/7] overflow-hidden">
                <img src={promo.banner} alt={promo.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <span className="flex items-center gap-1.5 text-xs body-muted readout mb-3">
                  <CalendarDays size={13} />
                  {formatDate(promo.startDate)} - {formatDate(promo.endDate)}
                </span>
                <h2 className="font-display font-semibold text-xl mb-3">{promo.title}</h2>
                <p className="body-muted text-sm leading-relaxed mb-6">{promo.content}</p>
                <button onClick={() => openTestDrive()} className="btn-primary">
                  Nhận ưu đãi ngay
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
};

export default Promotions;
