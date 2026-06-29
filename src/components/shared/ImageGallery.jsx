import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

const ImageGallery = ({ images, alt }) => {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goTo = (index) => setActive((index + images.length) % images.length);

  return (
    <div>
      <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-ink/5 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={images[active]}
            alt={`${alt} - ảnh ${active + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        <button
          onClick={() => goTo(active - 1)}
          aria-label="Ảnh trước"
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-ink/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => goTo(active + 1)}
          aria-label="Ảnh tiếp"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-ink/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight size={18} />
        </button>
        <button
          onClick={() => setLightboxOpen(true)}
          aria-label="Xem toàn màn hình"
          className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 dark:bg-ink/80 shadow-md"
        >
          <Expand size={16} />
        </button>
      </div>

      <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
              active === i ? 'border-electric-500' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={src} alt={`${alt} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 z-[110] bg-ink/95 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng"
              className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X size={20} />
            </button>
            <motion.img
              src={images[active]}
              alt={alt}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="max-h-[85vh] max-w-full object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImageGallery;
