import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CarCard from './CarCard';

const CarSlider = ({ cars }) => {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    if (!trackRef.current) return;
    const amount = trackRef.current.clientWidth * 0.8 * dir;
    trackRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2"
      >
        {cars.map((car) => (
          <div key={car.id} className="min-w-[300px] sm:min-w-[340px] snap-start">
            <CarCard car={car} />
          </div>
        ))}
      </div>

      <div className="hidden sm:flex items-center gap-3 justify-end mt-6">
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Trước"
          className="p-3 rounded-full border border-ink/15 dark:border-white/15 hover:border-electric-500 hover:text-electric-500 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Tiếp"
          className="p-3 rounded-full border border-ink/15 dark:border-white/15 hover:border-electric-500 hover:text-electric-500 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default CarSlider;
