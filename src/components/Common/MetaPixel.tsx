import { useEffect } from 'react';

interface MetaPixelProps {
  pixelId: string;
}

export const MetaPixel: React.FC<MetaPixelProps> = ({ pixelId }) => {
  useEffect(() => {
    // Facebook Pixel implementation
    const script = document.createElement('script');
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${pixelId}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [pixelId]);

  return null;
};

// Tracking functions
export const trackFacebookEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName, parameters);
  }
};

export const trackReservationEvent = (reservationData: any) => {
  trackFacebookEvent('Lead', {
    content_name: 'Restaurant Reservation',
    content_category: 'Dining',
    value: reservationData.guests * 50, // Estimated value per guest
    currency: 'USD'
  });
};

export const trackMenuInteraction = (item: any) => {
  trackFacebookEvent('ViewContent', {
    content_name: item.name,
    content_category: item.category,
    content_ids: [item.id],
    value: item.price,
    currency: 'USD'
  });
};