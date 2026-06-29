import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Moon, Sun, ChevronDown, Zap } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useTestDrive } from '../../context/TestDriveContext';
import { brand } from '../../data/brand';
import { cars, categories } from '../../data/cars';

const navLinks = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Xe điện', to: '/xe-dien', mega: true },
  { label: 'Bảng giá', to: '/bang-gia' },
  { label: 'Khuyến mãi', to: '/khuyen-mai' },
  { label: 'Tin tức', to: '/tin-tuc' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
  { label: 'Liên hệ', to: '/lien-he' },
];

const Navbar = () => {
  const scrolled = useScrollPosition(16);
  const { isDark, toggleDarkMode } = useDarkMode();
  const { openTestDrive } = useTestDrive();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const navBg = scrolled
    ? 'bg-white/90 dark:bg-ink/90 backdrop-blur-md shadow-card border-b border-ink/5 dark:border-white/5'
    : 'bg-transparent border-b border-transparent';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="container-page flex items-center justify-between h-[72px]">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl tracking-tightest">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-electric-500 text-white">
              <Zap size={18} fill="currentColor" />
            </span>
            {brand.name}
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 text-sm font-medium transition-colors ${
                        isActive ? 'text-electric-500' : 'hover:text-electric-500'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[640px] card-surface p-6 grid grid-cols-2 gap-4"
                      >
                        {cars.slice(0, 6).map((car) => (
                          <Link
                            key={car.id}
                            to={`/xe-dien/${car.slug}`}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-ink/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <img src={car.thumbnail} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
                            <div>
                              <p className="font-medium text-sm">{car.name}</p>
                              <p className="text-xs body-muted readout">
                                {new Intl.NumberFormat('vi-VN').format(car.price)} ₫
                              </p>
                            </div>
                          </Link>
                        ))}
                        <Link
                          to="/xe-dien"
                          className="col-span-2 text-center btn-ghost py-2 border-t border-ink/10 dark:border-white/10 mt-1 pt-3"
                        >
                          Xem toàn bộ mẫu xe →
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${isActive ? 'text-electric-500' : 'hover:text-electric-500'}`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              aria-label="Chuyển giao diện sáng/tối"
              className="p-2.5 rounded-full hover:bg-ink/5 dark:hover:bg-white/10 transition-colors"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href={`tel:${brand.hotlineRaw}`} className="flex items-center gap-2 text-sm font-medium">
              <Phone size={16} className="text-electric-500" />
              {brand.hotline}
            </a>
            <button onClick={() => openTestDrive()} className="btn-primary">
              Đăng ký lái thử
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Mở menu"
            className="lg:hidden p-2 rounded-full hover:bg-ink/5 dark:hover:bg-white/10"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-[90] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white dark:bg-ink shadow-2xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between px-5 h-[72px] border-b border-ink/10 dark:border-white/10">
                <span className="font-display font-bold text-lg">{brand.name}</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Đóng menu" className="p-2 rounded-full hover:bg-ink/5 dark:hover:bg-white/10">
                  <X size={22} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-3 text-base font-medium border-b border-ink/5 dark:border-white/5 ${
                        isActive ? 'text-electric-500' : ''
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {categories.slice(1).map((cat) => (
                    <Link
                      key={cat.value}
                      to={`/xe-dien?category=${cat.value}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-center py-2 rounded-full border border-ink/10 dark:border-white/15"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </nav>
              <div className="px-5 py-6 border-t border-ink/10 dark:border-white/10 space-y-3">
                <button onClick={toggleDarkMode} className="btn-outline w-full">
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {isDark ? 'Chế độ sáng' : 'Chế độ tối'}
                </button>
                <a href={`tel:${brand.hotlineRaw}`} className="btn-outline w-full">
                  <Phone size={16} />
                  {brand.hotline}
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openTestDrive();
                  }}
                  className="btn-primary w-full"
                >
                  Đăng ký lái thử
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
