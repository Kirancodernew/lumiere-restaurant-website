import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Plus } from 'lucide-react';

interface CalendarEvent {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
}

interface CalendarIntegrationProps {
  event: CalendarEvent;
  className?: string;
}

export const CalendarIntegration: React.FC<CalendarIntegrationProps> = ({ 
  event, 
  className = '' 
}) => {
  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const generateGoogleCalendarUrl = (): string => {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.title,
      dates: `${formatDate(event.startDate)}/${formatDate(event.endDate)}`,
      details: event.description,
      location: event.location
    });
    
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const generateICSFile = (): string => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Lumière Restaurant//EN',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(event.startDate)}`,
      `DTEND:${formatDate(event.endDate)}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description}`,
      `LOCATION:${event.location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    return `data:text/calendar;charset=utf8,${encodeURIComponent(icsContent)}`;
  };

  const generateOutlookUrl = (): string => {
    const params = new URLSearchParams({
      subject: event.title,
      body: event.description,
      startdt: event.startDate.toISOString(),
      enddt: event.endDate.toISOString(),
      location: event.location
    });
    
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  };

  const calendarOptions = [
    {
      name: 'Google Calendar',
      action: () => window.open(generateGoogleCalendarUrl(), '_blank'),
      icon: '📅'
    },
    {
      name: 'Outlook',
      action: () => window.open(generateOutlookUrl(), '_blank'),
      icon: '📧'
    },
    {
      name: 'Download ICS',
      action: () => {
        const link = document.createElement('a');
        link.href = generateICSFile();
        link.download = `${event.title.replace(/\s+/g, '_')}.ics`;
        link.click();
      },
      icon: '💾'
    }
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
        <Calendar size={18} className="text-amber-500" />
        <span>Add to Calendar</span>
      </h4>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {calendarOptions.map((option) => (
          <motion.button
            key={option.name}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={option.action}
            className="flex items-center justify-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 hover:bg-amber-100 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-700"
          >
            <span className="text-lg">{option.icon}</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {option.name}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// Utility function to create calendar events
export const createReservationCalendarEvent = (reservation: any): CalendarEvent => {
  const startDate = new Date(`${reservation.date}T${reservation.time}`);
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours duration

  return {
    title: `Dinner at Lumière Restaurant`,
    description: `Reservation for ${reservation.guests} guests at Lumière Restaurant. ${reservation.specialRequests ? `Special requests: ${reservation.specialRequests}` : ''}`,
    startDate,
    endDate,
    location: '123 Gourmet Street, Manhattan, NYC 10001'
  };
};