import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BatteryCharging,
  Zap,
  Timer,
  Users,
  Check,
  Play,
  ArrowRight,
} from 'lucide-react';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import ImageGallery from '../components/shared/ImageGallery';
import CarGrid from '../components/car/CarGrid';
import { getCarBySlug, getRelatedCars, categories } from '../data/cars';
import { formatPrice } from '../utils/formatPrice';
import { useTestDrive } from '../context/TestDriveContext';
import { fadeUp, staggerContainer, viewportOnce } from '../utils/animations';

const CarDetail = () => {
  const { slug } = useParams();
  const car = getCarBySlug(slug);
  const { openTestDrive } = useTestDrive();
  const [activeVersion, setActiveVersion] = useState(0);
  const [activeColor, setActiveColor] = useState(0);

  if (!car) return <Navigate to="/404" replace />;

  const categoryLabel = categories.find((c) => c.value === car.category)?.label || car.category;
  const relatedCars = getRelatedCars(car);
  const version = car.versions[activeVersion];

  const quickStats = [
    { icon: BatteryCharging, label: 'Tầm hoạt động', value: `${car.range} km` },
    { icon: Zap, label: 'Công suất', value: `${car.power} hp` },
    { icon: Timer, label: '0-100km/h', value: `${car.acceleration}s` },
    { icon: Users, label: 'Số ghế', value: `${car.seats} chỗ` },
  ];

  return (
    <>
      <Seo title={car.name} description={car.description} image={car.thumbnail} />

      <div className="container-page pt-8">
        <Breadcrumb items={[{ label: 'Xe điện', to: '/xe-dien' }, { label: car.name }]} />
      </div>

      {/* Banner */}
      <section className="container-page pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <ImageGallery images={car.gallery} alt={car.name} />
          </div>

          <div>
            <p className="eyebrow mb-3">{categoryLabel}</p>
            <h1 className="heading-lg mb-4">{car.name}</h1>
            <p className="body-muted leading-relaxed mb-6">{car.description}</p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="readout text-3xl font-semibold text-electric-500">{formatPrice(version.price)}</span>
              {car.oldPrice && (
                <span className="readout text-base body-muted line-through">{formatPrice(car.oldPrice)}</span>
              )}
            </div>

            <div className="grid grid-cols-4 gap-3 mb-7">
              {quickStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-ink/8 dark:border-white/8 p-3 text-center">
                  <stat.icon size={18} className="mx-auto text-electric-500 mb-2" />
                  <p className="readout text-sm font-semibold">{stat.value}</p>
                  <p className="text-[11px] body-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Phiên bản */}
            <div className="mb-6">
              <p className="font-medium text-sm mb-3">Phiên bản</p>
              <div className="grid sm:grid-cols-3 gap-2">
                {car.versions.map((v, i) => (
                  <button
                    key={v.name}
                    onClick={() => setActiveVersion(i)}
                    className={`text-left rounded-xl border px-4 py-3 transition-colors ${
                      activeVersion === i
                        ? 'border-electric-500 bg-electric-50 dark:bg-electric-500/10'
                        : 'border-ink/10 dark:border-white/10 hover:border-electric-500/50'
                    }`}
                  >
                    <p className="font-medium text-sm">{v.name}</p>
                    <p className="readout text-xs body-muted">{formatPrice(v.price)}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Màu sắc */}
            <div className="mb-8">
              <p className="font-medium text-sm mb-3">
                Màu sắc: <span className="body-muted">{car.colors[activeColor].name}</span>
              </p>
              <div className="flex items-center gap-3">
                {car.colors.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setActiveColor(i)}
                    aria-label={color.name}
                    className={`h-9 w-9 rounded-full border-2 transition-all ${
                      activeColor === i ? 'border-electric-500 scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => openTestDrive(car)} className="btn-primary">
                Đăng ký lái thử
              </button>
              <Link to="/lien-he" className="btn-outline">
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pin & Quãng đường */}
      <section className="section-pad bg-ink text-white">
        <div className="container-page">
          <p className="eyebrow !text-charge mb-3">Hiệu suất vận hành</p>
          <h2 className="heading-lg mb-10 max-w-lg">Công nghệ pin & tầm hoạt động</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'DUNG LƯỢNG PIN', value: car.battery.capacity, unit: 'kWh' },
              { label: 'LOẠI PIN', value: car.battery.type, unit: '' },
              { label: 'TẦM HOẠT ĐỘNG', value: car.range, unit: 'km' },
              { label: 'TỐC ĐỘ TỐI ĐA', value: car.topSpeed, unit: 'km/h' },
            ].map((item) => (
              <div key={item.label} className="border-t border-white/15 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wideish text-white/50 mb-2">{item.label}</p>
                <p className="readout text-2xl sm:text-3xl font-semibold">
                  {item.value} <span className="text-charge text-base">{item.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thông số kỹ thuật */}
      <section className="section-pad">
        <div className="container-page">
          <p className="eyebrow mb-3">Chi tiết kỹ thuật</p>
          <h2 className="heading-lg mb-10">Thông số kỹ thuật</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {car.specifications.map((group) => (
              <div key={group.group} className="card-surface p-6">
                <h3 className="font-display font-semibold mb-4">{group.group}</h3>
                <dl className="divide-y divide-ink/8 dark:divide-white/8">
                  {group.items.map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2.5 text-sm">
                      <dt className="body-muted">{item.label}</dt>
                      <dd className="readout font-medium text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tính năng, nội thất, ngoại thất */}
      <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
        <div className="container-page grid sm:grid-cols-3 gap-8">
          {[
            { title: 'Tính năng nổi bật', items: car.features },
            { title: 'Nội thất', items: car.interiorFeatures },
            { title: 'Ngoại thất', items: car.exteriorFeatures },
          ].map((block) => (
            <motion.div
              key={block.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <h3 className="font-display font-semibold text-lg mb-4">{block.title}</h3>
              <ul className="space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="text-electric-500 mt-0.5 shrink-0" />
                    <span className="body-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Video giới thiệu */}
      <section className="section-pad">
        <div className="container-page">
          <p className="eyebrow mb-3">Trải nghiệm</p>
          <h2 className="heading-lg mb-8">Video giới thiệu {car.name}</h2>
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-ink group cursor-pointer">
            <img src={car.gallery[1] || car.thumbnail} alt={`Video giới thiệu ${car.name}`} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-electric-500 group-hover:scale-110 transition-transform">
                <Play size={24} fill="currentColor" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Xe liên quan */}
      {relatedCars.length > 0 && (
        <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
          <div className="container-page">
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <p className="eyebrow mb-3">Khám phá thêm</p>
                <h2 className="heading-lg">Xe liên quan</h2>
              </div>
              <Link to="/xe-dien" className="btn-ghost">
                Xem tất cả <ArrowRight size={15} />
              </Link>
            </div>
            <CarGrid cars={relatedCars} />
          </div>
        </section>
      )}

      {/* Form đăng ký lái thử nhanh */}
      <section className="section-pad">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="container-page"
        >
          <div className="card-surface p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <motion.h2 variants={fadeUp} className="heading-md mb-3">
              Trải nghiệm {car.name} ngay hôm nay
            </motion.h2>
            <motion.p variants={fadeUp} className="body-muted mb-7">
              Đăng ký lái thử miễn phí, đội ngũ VELTRA sẽ liên hệ sắp xếp lịch hẹn phù hợp với bạn.
            </motion.p>
            <motion.div variants={fadeUp}>
              <button onClick={() => openTestDrive(car)} className="btn-primary !px-8">
                Đăng ký lái thử
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default CarDetail;
