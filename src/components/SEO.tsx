import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string;
}

export function SEO({ 
  title = 'EasyHyre: AI-Powered Hiring Assessments & Interview Platform for Smarter Recruitment',
  description = 'EasyHyre’s AI-driven hiring platform helps recruiters assess skills, conduct structured interviews, and eliminate bias—all in one place. Replace guesswork with data-backed candidate evaluations. ✅ Cheat-proof assessments ✅ AI interviews ✅ Customizable tests ✅ Faster hiring decisions. Try it free!',
  canonical = 'https://easyhyre.co',
  image = 'https://cdn.easyhyre.co/icons/easyhyre-og-image.png',
  type = 'website',
  keywords = 'hiring assessment platform, AI-powered recruitment platform, skills assessment tool'
}: SEOProps) {

  // Preserves your exact title format without auto-appending brand name
  const fullTitle = title;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}