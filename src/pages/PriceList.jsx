import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import PriceTable from '../components/shared/PriceTable';
import { cars } from '../data/cars';

const PriceList = () => (
  <>
    <Seo title="Bảng giá xe điện" description="Bảng giá niêm yết và ưu đãi toàn bộ mẫu xe điện VELTRA, kèm phương án trả góp và trả thẳng." />
    <div className="container-page pt-8">
      <Breadcrumb items={[{ label: 'Bảng giá' }]} />
    </div>

    <section className="container-page pb-20">
      <div className="mb-10">
        <p className="eyebrow mb-3">Cập nhật mới nhất</p>
        <h1 className="heading-lg mb-3">Bảng giá xe điện VELTRA</h1>
        <p className="body-muted max-w-xl">
          Giá bán đã bao gồm thuế VAT, chưa bao gồm phí đăng ký, biển số. Liên hệ showroom để được tư vấn chi tiết phương án tài chính.
        </p>
      </div>

      <div className="card-surface p-4 sm:p-6">
        <PriceTable cars={cars} />
      </div>

      <p className="text-xs body-muted mt-6">
        * Mức trả góp được tính tham khảo với lãi suất 7.5%/năm, trả trước 30%, thời hạn vay 36 tháng. Mức lãi suất thực tế tùy theo ngân hàng và hồ sơ vay.
      </p>
    </section>
  </>
);

export default PriceList;
