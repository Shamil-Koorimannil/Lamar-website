import React from 'react';
import { SITE_URL, business } from '../data/site';

// React 19 hoists <title>, <meta> and <link> rendered anywhere into <head>.
const Seo = ({ title, description, path = '/', image = '/og-image.jpg', keywords, jsonLd, noindex = false }) => {
  const fullTitle = title ? `${title} | ${business.name}` : `${business.name} | Premium Tiles & Sanitary Ware in Perinthalmanna`;
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const desc = description || business.description;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${business.name} logo`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </>
  );
};

export default Seo;
