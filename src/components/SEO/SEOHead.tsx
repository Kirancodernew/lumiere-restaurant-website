import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = "Lumière Restaurant - Culinary Excellence",
  description = "Experience culinary excellence in fine dining with our expertly crafted menu, exceptional service, and elegant atmosphere in the heart of Manhattan.",
  keywords = "restaurant, fine dining, gourmet, reservations, NYC, culinary, chef, wine, events, michelin",
  image = "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
  url = "https://lumiere-restaurant.com",
  type = "website"
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Lumière Restaurant" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Lumière Restaurant" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#D4AF37" />
      <meta name="msapplication-TileColor" content="#D4AF37" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "Lumière Restaurant",
          "description": description,
          "image": image,
          "url": url,
          "telephone": "+1-555-123-4567",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Gourmet Street",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10001",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "40.7359",
            "longitude": "-73.9911"
          },
          "openingHours": [
            "Mo-Th 17:00-22:00",
            "Fr-Sa 17:00-23:00", 
            "Su 16:00-21:00"
          ],
          "servesCuisine": "Fine Dining",
          "priceRange": "$$$",
          "acceptsReservations": true,
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "500"
          }
        })}
      </script>
    </Helmet>
  );
};