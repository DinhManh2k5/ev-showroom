import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import NewsGrid from '../components/news/NewsGrid';
import { news } from '../data/news';

const News = () => (
  <>
    <Seo title="Tin tức" description="Cập nhật tin tức mới nhất về sản phẩm, công nghệ và hoạt động của VELTRA." />
    <div className="container-page pt-8">
      <Breadcrumb items={[{ label: 'Tin tức' }]} />
    </div>

    <section className="container-page pb-20">
      <div className="mb-10">
        <p className="eyebrow mb-3">Bản tin VELTRA</p>
        <h1 className="heading-lg">Tin tức & Sự kiện</h1>
      </div>
      <NewsGrid articles={news} />
    </section>
  </>
);

export default News;
