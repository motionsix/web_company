import { useEffect } from 'react';

function StructuredData() {
  useEffect(() => {
    // Organization Schema
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MOTIONSIX STUDIO',
      url: 'https://www.motionsixstudio.com',
      logo: 'https://www.motionsixstudio.com/logo_1-1_3.png',
      description: 'Building games, events, and immersive experiences with cutting-edge technology',
      email: 'motionsixstudio@gmail.com',
      telephone: ['+66-99-620-5585', '+66-92-634-4491', '+66-98-965-3536'],
      sameAs: [
        'https://www.facebook.com/people/Motionsix-Studio/61556910114673/',
        'https://www.instagram.com/motionsixstudio/',
      ],
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'TH',
      },
    };

    // LocalBusiness Schema
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://www.motionsixstudio.com',
      name: 'MOTIONSIX STUDIO',
      image: 'https://www.motionsixstudio.com/logo_1-1_3.png',
      description: 'Creative production studio specializing in immersive experiences, interactive media, and digital platforms',
      url: 'https://www.motionsixstudio.com',
      telephone: '+66-99-620-5585',
      email: 'motionsixstudio@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Thailand',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 13.7563,
        longitude: 100.5018,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      priceRange: '$$',
    };

    // Service Schema - Immersive Experience
    const immersiveServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Immersive Experience',
      provider: {
        '@type': 'Organization',
        name: 'MOTIONSIX STUDIO',
      },
      description: 'Create immersive and memorable experiences with cutting-edge technology including AR, VR, and interactive installations',
      areaServed: {
        '@type': 'Country',
        name: 'Thailand',
      },
    };

    // Service Schema - Interactive Media
    const interactiveServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Interactive Media',
      provider: {
        '@type': 'Organization',
        name: 'MOTIONSIX STUDIO',
      },
      description: 'Develop creative and engaging interactive media for events, exhibitions, and digital experiences',
      areaServed: {
        '@type': 'Country',
        name: 'Thailand',
      },
    };

    // Service Schema - Digital Platform Solutions
    const digitalServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Digital Platform Solutions',
      provider: {
        '@type': 'Organization',
        name: 'MOTIONSIX STUDIO',
      },
      description: 'Design and develop digital platforms tailored for business and events',
      areaServed: {
        '@type': 'Country',
        name: 'Thailand',
      },
    };

    // BreadcrumbList Schema
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.motionsixstudio.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: 'https://www.motionsixstudio.com#services',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'About',
          item: 'https://www.motionsixstudio.com#about',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Contact',
          item: 'https://www.motionsixstudio.com#contact',
        },
      ],
    };

    // WebSite Schema with SearchAction
    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://www.motionsixstudio.com#website',
      url: 'https://www.motionsixstudio.com',
      name: 'MOTIONSIX STUDIO',
      description: 'Building games, events, and immersive experiences',
      publisher: {
        '@id': 'https://www.motionsixstudio.com#organization',
      },
      inLanguage: ['th', 'en'],
    };

    // Insert all schemas into the document head
    const schemas = [
      organizationSchema,
      localBusinessSchema,
      immersiveServiceSchema,
      interactiveServiceSchema,
      digitalServiceSchema,
      breadcrumbSchema,
      websiteSchema,
    ];

    const scriptElements: HTMLScriptElement[] = [];

    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      script.id = `structured-data-${index}`;
      document.head.appendChild(script);
      scriptElements.push(script);
    });

    // Cleanup function
    return () => {
      scriptElements.forEach((script) => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, []);

  return null;
}

export default StructuredData;
