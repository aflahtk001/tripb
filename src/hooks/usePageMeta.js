import { useEffect } from 'react';
import { site, picks } from '../data/site';

export default function usePageMeta({ title, desc, path }) {
  useEffect(() => {
    document.title = title;
    const url = site.domain + path;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', picks.cliff.src);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    let ld = document.head.querySelector('script[type="application/ld+json"]');
    if (!ld) {
      ld = document.createElement('script');
      ld.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: site.name,
      url: site.domain,
      telephone: site.phone,
      hasMap: site.mapsUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Thiruvambadi Rd, Kurakkanni',
        addressLocality: 'Varkala',
        addressRegion: 'Kerala',
        postalCode: '695141',
        addressCountry: 'IN',
      },
      areaServed: 'Varkala, Kerala',
      description: desc,
    });
  }, [title, desc, path]);
}
