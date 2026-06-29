import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';

const NotFound = () => (
  <>
    <Seo title="Không tìm thấy trang" />
    <section className="min-h-[70vh] flex items-center justify-center container-page">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <p className="readout text-7xl font-semibold text-electric-500/30 mb-4">404</p>
        <h1 className="heading-md mb-3">Không tìm thấy trang</h1>
        <p className="body-muted mb-8">Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Home size={16} /> Về trang chủ
          </Link>
          <Link to="/xe-dien" className="btn-outline">
            <ArrowLeft size={16} /> Xem xe điện
          </Link>
        </div>
      </motion.div>
    </section>
  </>
);

export default NotFound;
