import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, Settings, Heart, Calendar, ShoppingBag, Award, ChevronDown } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const UserMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { addNotification, setActiveModal } = useStore();

  // Get user data from localStorage
  const authData = JSON.parse(localStorage.getItem('lumiere_auth') || '{}');
  const user = authData.user;

  const handleLogout = () => {
    localStorage.removeItem('lumiere_auth');
    addNotification('success', 'You have been successfully logged out. Thank you for visiting Lumière!');
    // Reload the page to reset the app state
    window.location.reload();
  };

  const menuItems = [
    { icon: User, label: 'My Profile', action: () => { setActiveModal('profile'); setIsOpen(false); } },
    { icon: Calendar, label: 'My Reservations', action: () => { setActiveModal('reservationHistory'); setIsOpen(false); } },
    { icon: ShoppingBag, label: 'Order History', action: () => { setActiveModal('orderHistory'); setIsOpen(false); } },
    { icon: Award, label: 'Loyalty Points', action: () => { setActiveModal('loyalty'); setIsOpen(false); } },
    { icon: Heart, label: 'Gift Cards', action: () => { setActiveModal('giftCard'); setIsOpen(false); } },
    { icon: Settings, label: 'Settings', action: () => { setActiveModal('settings'); setIsOpen(false); } },
  ];

  if (!user) return null;

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 p-3 bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-full hover:bg-white/20 dark:hover:bg-gray-700/50 transition-all duration-300"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
        <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
          {user.name?.split(' ')[0] || 'Guest'}
        </span>
        <ChevronDown 
          size={16} 
          className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
            >
              {/* User Info Header */}
              <div className="p-6 bg-gradient-to-r from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center shadow-lg">
                    <User size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {user.name || 'Guest User'}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {user.email}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Award size={12} className="text-gold-500" />
                      <span className="text-xs text-gold-600 dark:text-gold-400 font-medium">
                        Member since {user.memberSince || '2024'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5, backgroundColor: 'rgba(245, 158, 11, 0.05)' }}
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                  >
                    <item.icon size={18} className="text-gray-500 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Logout Button */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};