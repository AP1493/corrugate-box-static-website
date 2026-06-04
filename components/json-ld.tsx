export function JsonLd() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+91XXXXXXXXXX'
  
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Amubja Containers',
    image: 'https://amubjacontainers.com/logo.png',
    url: 'https://amubjacontainers.com',
    telephone: phoneNumber,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chhatral',
      addressRegion: 'Gujarat',
      postalCode: '382729',
      addressCountry: 'IN',
    },
    areaServed: 'IN',
    foundingDate: '1989',
    description: 'Premium corrugated box manufacturer',
    priceRange: '₹₹',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
