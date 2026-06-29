import { Helmet } from 'react-helmet-async';
import { brand } from '../../data/brand';

const Seo = ({ title, description, image, url }) => {
  const fullTitle = title ? `${title} | ${brand.name}` : `${brand.name} - ${brand.tagline}`;
  const desc = description || brand.description;
  const ogImage = image || 'https://picsum.photos/seed/veltra-og/1200/630';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
    </Helmet>
  );
};

export default Seo;
