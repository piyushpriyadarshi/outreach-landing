import { Helmet } from 'react-helmet-async';

interface SchemaOrgProps {
  url: string;
  title: string;
  description: string;
  imageUrl?: string;
  type?: 'WebSite' | 'Product' | 'Organization' | 'Article';
}

export function SchemaOrg({ 
  url, 
  title, 
  description, 
  imageUrl = 'https://easyhyre.com/og-image.jpg',
  type = 'WebSite'
}: SchemaOrgProps) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
    url,
    name: title,
    description,
    image: imageUrl,
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EasyHyre',
    url: 'https://easyhyre.com',
    logo: 'https://easyhyre.com/logo.png',
    sameAs: [
      'https://twitter.com/easyhyre',
      'https://linkedin.com/company/easyhyre',
      'https://github.com/easyhyre'
    ]
  };

  const schema = type === 'Organization' ? organizationSchema : baseSchema;

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}