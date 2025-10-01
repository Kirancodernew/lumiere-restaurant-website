import React, { useEffect, useState } from 'react';

interface A11yAnnouncerProps {
  message: string;
  priority?: 'polite' | 'assertive';
}

export const A11yAnnouncer: React.FC<A11yAnnouncerProps> = ({ 
  message, 
  priority = 'polite' 
}) => {
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (message) {
      setAnnouncement(message);
      // Clear after announcement
      const timer = setTimeout(() => setAnnouncement(''), 1000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div
      role="status"
      aria-live={priority}
      aria-atomic="true"
      className="sr-only"
    >
      {announcement}
    </div>
  );
};

// Hook for managing announcements
export const useA11yAnnouncer = () => {
  const [message, setMessage] = useState('');

  const announce = (text: string) => {
    setMessage(text);
  };

  return { message, announce };
};