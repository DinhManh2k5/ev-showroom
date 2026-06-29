import { Link } from 'react-router-dom';
import { FaFacebookF, FaYoutube } from 'react-icons/fa';
import { MapPin, Phone, Mail, Zap, MessageCircle } from 'lucide-react';
import { brand } from '../../data/brand';
import { cars } from '../../data/cars';

const Footer = () => (
  <footer className="bg-surface-alt dark:bg-surface-darkAlt border-t border-ink/5 dark:border-white/5">
    <div className="container-page section-pad !py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-2">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl tracking-tightest">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-electric-500 text-white">
            <Zap size={18} fill="currentColor" />
          </span>
          {brand.name}
        </Link>
        <p className="body-muted text-sm mt-4 leading-relaxed max-w-sm">{brand.description}</p>
        <div className="flex items-center gap-3 mt-5">
          <a
            href={brand.social.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="p-2.5 rounded-full bg-white dark:bg-surface-dark border border-ink/10 dark:border-white/10 hover:text-electric-500 hover:border-electric-500 transition-colors"
          >
            <FaFacebookF size={15} />
          </a>
          <a
            href={brand.social.zalo}
            target="_blank"
            rel="noreferrer"
            aria-label="Zalo"
            className="p-2.5 rounded-full bg-white dark:bg-surface-dark border border-ink/10 dark:border-white/10 hover:text-electric-500 hover:border-electric-500 transition-colors"
          >
            <MessageCircle size={16} />
          </a>
          <a
            href={brand.social.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="Youtube"
            className="p-2.5 rounded-full bg-white dark:bg-surface-dark border border-ink/10 dark:border-white/10 hover:text-electric-500 hover:border-electric-500 transition-colors"
          >
            <FaYoutube size={17} />
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-display font-semibold mb-4">Menu nhanh</h4>
        <ul className="space-y-2.5 text-sm body-muted">
          <li><Link to="/xe-dien" className="hover:text-electric-500 transition-colors">Xe điện</Link></li>
          <li><Link to="/bang-gia" className="hover:text-electric-500 transition-colors">Bảng giá</Link></li>
          <li><Link to="/khuyen-mai" className="hover:text-electric-500 transition-colors">Khuyến mãi</Link></li>
          <li><Link to="/tin-tuc" className="hover:text-electric-500 transition-colors">Tin tức</Link></li>
          <li><Link to="/gioi-thieu" className="hover:text-electric-500 transition-colors">Giới thiệu</Link></li>
          <li><Link to="/lien-he" className="hover:text-electric-500 transition-colors">Liên hệ</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display font-semibold mb-4">Mẫu xe</h4>
        <ul className="space-y-2.5 text-sm body-muted">
          {cars.slice(0, 6).map((car) => (
            <li key={car.id}>
              <Link to={`/xe-dien/${car.slug}`} className="hover:text-electric-500 transition-colors">
                {car.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-display font-semibold mb-4">Showroom</h4>
        <ul className="space-y-3 text-sm body-muted">
          <li className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-electric-500" />
            <span>{brand.address}</span>
          </li>
          <li className="flex items-center gap-2">
            <Phone size={16} className="shrink-0 text-electric-500" />
            <a href={`tel:${brand.hotlineRaw}`} className="hover:text-electric-500 transition-colors">{brand.hotline}</a>
          </li>
          <li className="flex items-center gap-2">
            <Mail size={16} className="shrink-0 text-electric-500" />
            <a href={`mailto:${brand.email}`} className="hover:text-electric-500 transition-colors">{brand.email}</a>
          </li>
        </ul>
      </div>
    </div>

    <div className="divider-line" />

    <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs body-muted">
      <p>© {new Date().getFullYear()} {brand.fullName}. Tất cả quyền được bảo lưu.</p>
      <p>Thiết kế &amp; phát triển bởi đội ngũ {brand.name} Digital</p>
    </div>
  </footer>
);

export default Footer;
