import { motion } from 'framer-motion';
import CarCard from './CarCard';
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations';

const CarGrid = ({ cars }) => {
  if (!cars || cars.length === 0) {
    return (
      <div className="text-center py-16 body-muted">
        Không tìm thấy mẫu xe phù hợp với bộ lọc hiện tại.
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {cars.map((car) => (
        <motion.div key={car.id} variants={fadeUp}>
          <CarCard car={car} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CarGrid;
