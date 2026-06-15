import traderData from '../data/trader.json';

const JsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": traderData.businessName,
    "image": traderData.images.hero,
    "@id": `https://${traderData.slug}.tenddapp.uk`,
    "url": `https://${traderData.slug}.tenddapp.uk`,
    "telephone": traderData.phone,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": traderData.area,
      "addressCountry": "GB"
    },
    "description": traderData.about,
    "service": traderData.services.map(service => ({
      "@type": "Service",
      "name": service
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default JsonLd;
