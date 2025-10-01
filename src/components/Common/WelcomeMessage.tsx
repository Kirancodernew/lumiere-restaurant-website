import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Gift } from 'lucide-react';

export const WelcomeMessage: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const authData = JSON.parse(localStorage.getItem('lumiere_auth') || '{}');
    if (authData.isAuthenticated && authData.user) {
      setUser(authData.user);
      
      // Check if this is a new session (show welcome message)
      const lastWelcome = localStorage.getItem('lumiere_last_welcome');
      const now = new Date().getTime();
      
      if (!lastWelcome || now - parseInt(lastWelcome) > 24 * 60 * 60 * 1000) {
        setShowWelcome(true);
        localStorage.setItem('lumiere_last_welcome', now.toString());
      }
    }
  }, []);

  if (!showWelcome || !user) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
        className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 max-w-md w-full mx-4"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-2xl p-6 shadow-2xl border border-gold-400"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="inline-block mb-4"
            >
              <Crown size={32} className="text-gold-200" />
            </motion.div>
            
            <h3 className="text-xl font-bold mb-2">
              Welcome back, {user.name?.split(' ')[0]}!
            </h3>
            
            <p className="text-gold-100 mb-4">
              Your table awaits. Discover today's chef specials and exclusive member offers.
            </p>

            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Gift size={16} className="text-gold-200" />
                <span className="text-sm">Special offers available</span>
              </div>
              <div className="flex items-center space-x-1">
                <Sparkles size={16} className="text-gold-200" />
                <span className="text-sm">New menu items</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowWelcome(false)}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 backdrop-blur-sm"
            >
              Explore Menu
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};