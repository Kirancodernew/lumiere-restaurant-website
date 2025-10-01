import React from 'react';
import { Helmet } from 'react-helmet-async';

export const PrintStyles: React.FC = () => {
  return (
    <Helmet>
      <style type="text/css">{`
        @media print {
          /* Hide non-essential elements */
          .no-print,
          header,
          nav,
          .fixed,
          .sticky,
          button:not(.print-button),
          .modal,
          .notification {
            display: none !important;
          }

          /* Optimize layout for print */
          body {
            font-size: 12pt;
            line-height: 1.4;
            color: #000;
            background: #fff;
          }

          /* Page breaks */
          .page-break {
            page-break-before: always;
          }

          .avoid-break {
            page-break-inside: avoid;
          }

          /* Print-specific styles */
          .print-only {
            display: block !important;
          }

          /* Menu items for print */
          .menu-item {
            border: 1px solid #ddd;
            margin-bottom: 10px;
            padding: 10px;
            page-break-inside: avoid;
          }

          /* Reservation details */
          .reservation-print {
            border: 2px solid #D4AF37;
            padding: 20px;
            margin: 20px 0;
          }

          /* QR codes and contact info */
          .contact-print {
            text-align: center;
            margin-top: 30px;
            border-top: 1px solid #ddd;
            padding-top: 20px;
          }

          /* Logo for print */
          .logo-print {
            text-align: center;
            margin-bottom: 30px;
          }

          .logo-print h1 {
            font-size: 24pt;
            color: #D4AF37;
            margin: 0;
          }

          /* Hide images that are too large */
          img {
            max-width: 100%;
            height: auto;
          }

          .hero-image {
            display: none;
          }
        }
      `}</style>
    </Helmet>
  );
};