import { motion } from 'framer-motion';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import { brand } from '../data/brand';
import { fadeUp, fadeLeft, staggerContainer, viewportOnce } from '../utils/animations';

const About = () => (
  <>
    <Seo title="Giới thiệu" description={brand.description} />
    <div className="container-page pt-8">
      <Breadcrumb items={[{ label: 'Giới thiệu' }]} />
    </div>

    {/* Giới thiệu showroom */}
    <section className="container-page pb-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="eyebrow mb-3">Về chúng tôi</p>
          <h1 className="heading-lg mb-5">{brand.fullName}</h1>
          <p className="body-muted leading-relaxed mb-4">{brand.description}</p>
          <p className="body-muted leading-relaxed">
            Thành lập từ năm {brand.founded}, VELTRA không ngừng phát triển dải sản phẩm xe điện đa dạng, từ xe đô thị nhỏ gọn đến SUV cao cấp,
            nhằm phục vụ tối đa nhu cầu di chuyển của khách hàng Việt Nam.
          </p>
        </motion.div>
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="aspect-[4/3] rounded-2xl overflow-hidden"
        >
          <img src="https://picsum.photos/seed/veltra-showroom/900/700" alt={brand.fullName} className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>

    {/* Sứ mệnh & Tầm nhìn */}
    <section className="section-pad bg-ink text-white">
      <div className="container-page grid sm:grid-cols-2 gap-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <p className="eyebrow !text-charge mb-4">Sứ mệnh</p>
          <p className="text-white/80 leading-relaxed">{brand.mission}</p>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <p className="eyebrow !text-charge mb-4">Tầm nhìn</p>
          <p className="text-white/80 leading-relaxed">{brand.vision}</p>
        </motion.div>
      </div>
    </section>

    {/* Giá trị cốt lõi */}
    <section className="section-pad">
      <div className="container-page">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="eyebrow mb-3">Điều chúng tôi tin tưởng</p>
          <h2 className="heading-lg">Giá trị cốt lõi</h2>
        </div>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {brand.coreValues.map((value, i) => (
            <motion.div key={value.title} variants={fadeUp} className="card-surface p-6">
              <span className="readout text-3xl font-semibold text-electric-500/25">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display font-semibold text-base mt-3 mb-2">{value.title}</h3>
              <p className="text-sm body-muted leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Quy trình phục vụ */}
    <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
      <div className="container-page">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="eyebrow mb-3">Đồng hành cùng bạn</p>
          <h2 className="heading-lg">Quy trình phục vụ</h2>
        </div>
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {brand.process.map((step) => (
            <motion.div key={step.step} variants={fadeUp} className="flex gap-4">
              <span className="readout shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-electric-500 text-white text-sm font-semibold">
                {step.step}
              </span>
              <div>
                <h3 className="font-display font-semibold text-base mb-1.5">{step.title}</h3>
                <p className="text-sm body-muted leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </>
);

export default About;
