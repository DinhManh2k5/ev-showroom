import { AnimatePresence, motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp, Send } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { brand } from '../../data/brand';

const FloatingButtons = () => {
  const scrolled = useScrollPosition(400);

  const items = [
    { icon: Phone, label: 'Gọi điện', href: `tel:${brand.hotlineRaw}`, bg: 'bg-electric-500' },
    { icon: Send, label: 'Messenger', href: brand.social.facebook, bg: 'bg-[#0866FF]' },
    { icon: MessageCircle, label: 'Zalo', href: brand.social.zalo, bg: 'bg-[#0068FF]' },
  ];

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {scrolled && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Lên đầu trang"
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink dark:bg-white text-white dark:text-ink shadow-lg"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {items.map(({ icon: Icon, label, href, bg }) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={label}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -4, 0] }}
          transition={{ y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: Math.random() } }}
          className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ${bg}`}
        >
          <Icon size={20} />
        </motion.a>
      ))}
    </div>
  );
};

export default FloatingButtons;
