import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Shield, Settings } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('lumiere_cookie_consent');
    if (!consent) {
      setTimeout(() => setShowConsent(true), 2000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lumiere_cookie_consent', 'accepted');
    setShowConsent(false);
  };

  const handleDecline = () => {
    localStorage.setItem('lumiere_cookie_consent', 'declined');
    setShowConsent(false);
  };

  return (
    <AnimatePresence>
      {showConsent && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50"
        >
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Cookie className="text-white" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    We value your privacy
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    We use cookies to enhance your dining experience and provide personalized recommendations.
                  </p>
                  
                  {showDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4 text-xs text-gray-600 dark:text-gray-400"
                    >
                      <p className="mb-2"><strong>Essential:</strong> Required for basic site functionality</p>
                      <p className="mb-2"><strong>Analytics:</strong> Help us improve your experience</p>
                      <p><strong>Marketing:</strong> Personalized offers and recommendations</p>
                    </motion.div>
                  )}
                  
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={handleAccept}
                      className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300"
                    >
                      Accept All
                    </button>
                    <button
                      onClick={() => setShowDetails(!showDetails)}
                      className="flex items-center justify-center space-x-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300"
                    >
                      <Settings size={14} />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={handleDecline}
                      className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                    >
                      Decline
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setShowConsent(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};