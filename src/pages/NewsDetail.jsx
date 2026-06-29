import { useParams, Navigate, Link } from 'react-router-dom';
import { CalendarDays, ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import NewsGrid from '../components/news/NewsGrid';
import { getNewsBySlug, news } from '../data/news';
import { formatDate } from '../utils/formatPrice';

const NewsDetail = () => {
  const { slug } = useParams();
  const article = getNewsBySlug(slug);

  if (!article) return <Navigate to="/404" replace />;

  const otherArticles = news.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <>
      <Seo title={article.title} description={article.excerpt} image={article.thumbnail} />
      <div className="container-page pt-8">
        <Breadcrumb items={[{ label: 'Tin tức', to: '/tin-tuc' }, { label: article.title }]} />
      </div>

      <article className="container-page pb-20">
        <div className="max-w-3xl mx-auto">
          <span className="flex items-center gap-1.5 text-xs body-muted readout mb-4">
            <CalendarDays size={13} />
            {formatDate(article.date)}
          </span>
          <h1 className="heading-lg mb-8">{article.title}</h1>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-10">
            <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover" />
          </div>
          <div className="prose-content space-y-5">
            {article.content.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-[15px] body-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <Link to="/tin-tuc" className="btn-ghost mt-10 inline-flex">
            <ArrowLeft size={15} /> Quay lại danh sách tin tức
          </Link>
        </div>
      </article>

      <section className="section-pad bg-surface-alt dark:bg-surface-darkAlt">
        <div className="container-page">
          <h2 className="heading-md mb-8">Bài viết liên quan</h2>
          <NewsGrid articles={otherArticles} />
        </div>
      </section>
    </>
  );
};

export default NewsDetail;
