import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import ContactForm from '../components/shared/ContactForm';
import { brand } from '../data/brand';

const Contact = () => (
  <>
    <Seo title="Liên hệ" description={`Liên hệ ${brand.fullName} qua hotline ${brand.hotline} hoặc đến trực tiếp showroom tại ${brand.address}.`} />
    <div className="container-page pt-8">
      <Breadcrumb items={[{ label: 'Liên hệ' }]} />
    </div>

    <section className="container-page pb-20">
      <div className="mb-10 max-w-xl">
        <p className="eyebrow mb-3">Kết nối với VELTRA</p>
        <h1 className="heading-lg mb-3">Liên hệ với chúng tôi</h1>
        <p className="body-muted">Đội ngũ tư vấn VELTRA luôn sẵn sàng hỗ trợ bạn 7 ngày trong tuần.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card-surface p-5">
              <MapPin size={20} className="text-electric-500 mb-3" />
              <p className="text-sm font-medium mb-1">Địa chỉ showroom</p>
              <p className="text-sm body-muted">{brand.address}</p>
            </div>
            <div className="card-surface p-5">
              <Phone size={20} className="text-electric-500 mb-3" />
              <p className="text-sm font-medium mb-1">Hotline</p>
              <a href={`tel:${brand.hotlineRaw}`} className="text-sm body-muted hover:text-electric-500 transition-colors">{brand.hotline}</a>
            </div>
            <div className="card-surface p-5">
              <Mail size={20} className="text-electric-500 mb-3" />
              <p className="text-sm font-medium mb-1">Email</p>
              <a href={`mailto:${brand.email}`} className="text-sm body-muted hover:text-electric-500 transition-colors">{brand.email}</a>
            </div>
            <div className="card-surface p-5">
              <Clock size={20} className="text-electric-500 mb-3" />
              <p className="text-sm font-medium mb-1">Giờ làm việc</p>
              <p className="text-sm body-muted">{brand.workingHours}</p>
            </div>
          </div>

          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-ink/8 dark:border-white/8">
            <iframe
              src={brand.mapEmbedUrl}
              title="Bản đồ showroom VELTRA"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  </>
);

export default Contact;
