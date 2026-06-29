import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BatteryCharging, Gauge, Zap, ArrowRight } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useTestDrive } from '../../context/TestDriveContext';

const CarCard = ({ car }) => {
  const { openTestDrive } = useTestDrive();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="card-surface overflow-hidden group flex flex-col h-full"
    >
      <Link to={`/xe-dien/${car.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-ink/5">
        <img
          src={car.thumbnail}
          alt={car.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {car.isNew && (
          <span className="absolute top-3 left-3 bg-electric-500 text-white text-xs font-medium px-3 py-1 rounded-full">
            Mới
          </span>
        )}
        {car.oldPrice && (
          <span className="absolute top-3 right-3 bg-ink/85 text-white text-xs font-medium px-3 py-1 rounded-full">
            Ưu đãi
          </span>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="eyebrow mb-1">{car.category.toUpperCase()}</p>
        <Link to={`/xe-dien/${car.slug}`}>
          <h3 className="font-display font-semibold text-lg mb-2 hover:text-electric-500 transition-colors">
            {car.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="readout font-semibold text-electric-500">{formatPrice(car.price)}</span>
          {car.oldPrice && (
            <span className="readout text-xs body-muted line-through">{formatPrice(car.oldPrice)}</span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs body-muted mb-5 pt-4 border-t border-ink/8 dark:border-white/8">
          <div className="flex flex-col gap-1">
            <BatteryCharging size={15} className="text-electric-500" />
            <span className="readout text-ink dark:text-white font-medium">{car.range} km</span>
          </div>
          <div className="flex flex-col gap-1">
            <Zap size={15} className="text-electric-500" />
            <span className="readout text-ink dark:text-white font-medium">{car.power} hp</span>
          </div>
          <div className="flex flex-col gap-1">
            <Gauge size={15} className="text-electric-500" />
            <span className="readout text-ink dark:text-white font-medium">{car.acceleration}s</span>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-2">
          <Link to={`/xe-dien/${car.slug}`} className="btn-outline flex-1 !py-2.5 text-sm">
            Xem chi tiết
          </Link>
          <button
            onClick={() => openTestDrive(car)}
            aria-label="Đăng ký lái thử"
            className="p-2.5 rounded-full bg-electric-500 text-white hover:bg-electric-600 transition-colors"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;
