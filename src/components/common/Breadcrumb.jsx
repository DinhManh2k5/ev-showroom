import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

// items: [{ label, to }] - phần tử cuối là trang hiện tại, không có liên kết
const Breadcrumb = ({ items = [] }) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm body-muted py-4 flex-wrap">
    <Link to="/" className="flex items-center gap-1 hover:text-electric-500 transition-colors">
      <Home size={14} />
      <span>Trang chủ</span>
    </Link>
    {items.map((item, index) => {
      const isLast = index === items.length - 1;
      return (
        <span key={index} className="flex items-center gap-1.5">
          <ChevronRight size={14} className="opacity-50" />
          {isLast || !item.to ? (
            <span className="text-ink dark:text-white font-medium">{item.label}</span>
          ) : (
            <Link to={item.to} className="hover:text-electric-500 transition-colors">
              {item.label}
            </Link>
          )}
        </span>
      );
    })}
  </nav>
);

export default Breadcrumb;
