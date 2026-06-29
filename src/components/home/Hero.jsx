import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useTestDrive } from '../../context/TestDriveContext';
import { fadeUp, fadeRight, staggerContainer } from '../../utils/animations';

const stats = [
  { label: 'TẦM HOẠT ĐỘNG TỐI ĐA', value: '580', unit: 'km' },
  { label: 'SẠC NHANH 10–80%', value: '18', unit: 'phút' },
  { label: 'TĂNG TỐC 0–100KM/H', value: '4.2', unit: 'giây' },
];

const Hero = () => {
  const { openTestDrive } = useTestDrive();

  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-ink">
      <img
        src="https://picsum.photos/seed/veltra-hero/1920/1200"
        alt="VELTRA - xe điện thế hệ mới"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <motion.div
        variants={staggerContainer(0.15, 0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 container-page pb-20 sm:pb-24 pt-40 w-full text-white"
      >
        <motion.p variants={fadeUp} className="eyebrow !text-charge mb-5">
          VELTRA · KỶ NGUYÊN DI CHUYỂN ĐIỆN
        </motion.p>
        <motion.h1 variants={fadeUp} className="heading-xl max-w-3xl mb-6">
          Chuyển động của <span className="text-charge">tương lai</span>, bắt đầu từ hôm nay.
        </motion.h1>
        <motion.p variants={fadeUp} className="text-white/70 max-w-lg text-base sm:text-lg mb-10">
          Khám phá dải sản phẩm xe điện VELTRA — từ đô thị nhỏ gọn đến SUV 7 chỗ mạnh mẽ, mỗi mẫu xe là một tuyên ngôn công nghệ.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mb-16">
          <Link to="/xe-dien" className="btn-primary !px-7 !py-3.5">
            Khám phá xe điện <ArrowRight size={16} />
          </Link>
          <button onClick={() => openTestDrive()} className="btn-outline !border-white/30 !text-white hover:!text-ink hover:!bg-white !px-7 !py-3.5">
            Đăng ký lái thử
          </button>
        </motion.div>

        <motion.div variants={fadeRight} className="flex flex-wrap gap-x-10 gap-y-6 border-t border-white/15 pt-7">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-[11px] uppercase tracking-wideish text-white/50 mb-1">{stat.label}</p>
              <p className="readout text-3xl sm:text-4xl font-semibold text-white">
                {stat.value}
                <span className="text-base text-charge ml-1">{stat.unit}</span>
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60"
      >
        <ChevronDown size={22} />
      </motion.div>
    </section>
  );
};

export default Hero;
