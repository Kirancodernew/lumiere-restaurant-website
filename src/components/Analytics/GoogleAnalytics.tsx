import React, { useEffect } from 'react';

interface GoogleAnalyticsProps {
  trackingId: string;
}

export const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ trackingId }) => {
  useEffect(() => {
    // Load Google Analytics script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${trackingId}', {
        page_title: document.title,
        page_location: window.location.href
      });
    `;
    document.head.appendChild(script2);

    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, [trackingId]);

  return null;
};

// Analytics utility functions
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, parameters);
  }
};

export const trackReservation = (reservationData: any) => {
  trackEvent('reservation_made', {
    event_category: 'engagement',
    event_label: 'reservation',
    value: reservationData.guests,
    custom_parameters: {
      date: reservationData.date,
      time: reservationData.time,
      party_size: reservationData.guests
    }
  });
};

export const trackMenuView = (category: string) => {
  trackEvent('menu_category_view', {
    event_category: 'engagement',
    event_label: category,
    custom_parameters: {
      category: category
    }
  });
};

export const trackOrderItem = (item: any) => {
  trackEvent('add_to_cart', {
    event_category: 'ecommerce',
    event_label: item.name,
    value: item.price,
    custom_parameters: {
      item_name: item.name,
      item_category: item.category,
      item_price: item.price
    }
  });
};