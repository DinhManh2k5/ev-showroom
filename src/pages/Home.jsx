import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BatteryCharging,
  Leaf,
  Wallet,
  ShieldCheck,
  Cpu,
  Gauge,
  Wifi,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Seo from '../components/common/Seo';
import Hero from '../components/home/Hero';
import CarSlider from '../components/car/CarSlider';
import FeatureSection from '../components/home/FeatureSection';
import PromotionSection from '../components/home/PromotionSection';
import CTASection from '../components/home/CTASection';
import NewsGrid from '../components/news/NewsGrid';
import FAQ from '../components/shared/FAQ';
import Testimonial from '../components/shared/Testimonial';
import { getFeaturedCars } from '../data/cars';
import { promotions } from '../data/promotions';
import { getLatestNews } from '../data/news';
import { faqs } from '../data/faq';
import { testimonials } from '../data/testimonials';
import { brand } from '../data/brand';
import { fadeLeft, staggerContainer, fadeUp, viewportOnce } from '../utils/animations';

const advantages = [
  { icon: Wallet, title: 'Tiết kiệm chi phí', description: 'Chi phí năng lượng và bảo dưỡng thấp hơn đến 70% so với xe động cơ đốt trong.' },
  { icon: Leaf, title: 'Thân thiện môi trường', description: 'Không khí thải trực tiếp, góp phần giảm ô nhiễm không khí đô thị.' },
  { icon: Gauge, title: 'Vận hành mạnh mẽ', description: 'Mô-men xoắn tức thì giúp khả năng tăng tốc vượt trội ngay từ vòng tua thấp.' },
  { icon: BatteryCharging, title: 'Sạc nhanh tiện lợi', description: 'Hệ thống trạm sạc VELTRA Charge phủ rộng toàn quốc, sạc nhanh chỉ trong 20-30 phút.' },
];

const features = [
  { icon: ShieldCheck, title: 'An toàn 5 sao', description: 'Khung gầm cứng vững cùng hệ thống túi khí và cảm biến cảnh báo va chạm toàn diện.' },
  { icon: Cpu, title: 'Trí tuệ thông minh', description: 'Hệ thống hỗ trợ lái ADAS và cập nhật phần mềm từ xa (OTA) liên tục.' },
  { icon: Wifi, title: 'Kết nối liền mạch', description: 'Tích hợp Apple CarPlay, Android Auto và ứng dụng điều khiển từ xa qua điện thoại.' },
  { icon: Sparkles, title: 'Thiết kế tinh tế', description: 'Ngôn ngữ thiết kế khí động học hiện đại, tối ưu hiệu suất và thẩm mỹ.' },
];

const Home = () => {
  const featuredCars = getFeaturedCars();

  return (
    <>
      <Seo title="Trang chủ" description={brand.description} />

      <Hero />

      {/* Mẫu xe nổi bật */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">Dải sản phẩm</p>
              <h2 className="heading-lg">Mẫu xe nổi bật</h2>
            </div>
            <Link to="/xe-dien" className="btn-ghost">
              Xem toàn bộ <ArrowRight size={15} />
            </Link>
          </div>
          <CarSlider cars={featuredCars} />
        </div>
      </section>

      {/* Giới thiệu thương hiệu */}
      <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden"
          >
            <img src="https://picsum.photos/seed/veltra-brand/900/700" alt={brand.fullName} className="w-full h-full object-cover" />
          </motion.div>
          <motion.div variants={staggerContainer(0.1)} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <motion.p variants={fadeUp} className="eyebrow mb-4">Về {brand.name}</motion.p>
            <motion.h2 variants={fadeUp} className="heading-lg mb-5">
              Tiên phong kiến tạo tương lai di chuyển xanh
            </motion.h2>
            <motion.p variants={fadeUp} className="body-muted leading-relaxed mb-6">
              {brand.mission}
            </motion.p>
            <motion.ul variants={fadeUp} className="space-y-3 mb-8">
              {['Hơn 200 trạm sạc nhanh toàn quốc', 'Bảo hành pin đến 10 năm', '10 mẫu xe đa dạng phân khúc'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 size={17} className="text-electric-500 shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>
            <motion.div variants={fadeUp}>
              <Link to="/gioi-thieu" className="btn-primary">
                Tìm hiểu thêm <ArrowRight size={15} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <FeatureSection
        eyebrow="Vì sao chọn xe điện"
        title="Ưu điểm của xe điện VELTRA"
        description="Một lựa chọn thông minh hơn cho hành trình của bạn và môi trường sống xung quanh."
        items={advantages}
      />

      <FeatureSection
        eyebrow="Công nghệ"
        title="Tính năng nổi bật"
        description="Mỗi mẫu xe VELTRA được trang bị công nghệ tiên tiến nhất trong phân khúc."
        items={features}
        dark
      />

      <PromotionSection promotions={promotions.slice(0, 2)} />

      {/* Quy trình mua xe */}
      <section className="section-pad">
        <div className="container-page">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="eyebrow mb-3">Hành trình sở hữu xe</p>
            <h2 className="heading-lg">Quy trình mua xe đơn giản</h2>
          </div>
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {brand.process.map((step) => (
              <motion.div key={step.step} variants={fadeUp} className="relative p-6 rounded-2xl border border-ink/8 dark:border-white/8">
                <span className="readout text-4xl font-semibold text-electric-500/20 absolute top-4 right-5">
                  {String(step.step).padStart(2, '0')}
                </span>
                <h3 className="font-display font-semibold text-base mb-2 relative z-10">{step.title}</h3>
                <p className="text-sm body-muted leading-relaxed relative z-10">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Đánh giá khách hàng */}
      <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
        <div className="container-page">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="eyebrow mb-3">Khách hàng nói gì</p>
            <h2 className="heading-lg">Trải nghiệm thực tế từ chủ xe VELTRA</h2>
          </div>
          <Testimonial testimonials={testimonials.slice(0, 3)} />
        </div>
      </section>

      {/* Tin tức */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">Cập nhật</p>
              <h2 className="heading-lg">Tin tức mới nhất</h2>
            </div>
            <Link to="/tin-tuc" className="btn-ghost">
              Xem tất cả <ArrowRight size={15} />
            </Link>
          </div>
          <NewsGrid articles={getLatestNews(3)} />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
        <div className="container-page">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="eyebrow mb-3">Hỏi & Đáp</p>
            <h2 className="heading-lg">Câu hỏi thường gặp</h2>
          </div>
          <FAQ items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CTASection />
    </>
  );
};

export default Home;
