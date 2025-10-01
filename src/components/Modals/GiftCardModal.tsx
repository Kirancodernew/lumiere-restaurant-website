import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { GiftCardSystem } from '../Business/GiftCardSystem';

export const GiftCardModal: React.FC = () => {
  const { activeModal, setActiveModal } = useStore();
  const isOpen = activeModal === 'giftCard';

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setActiveModal(null)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20">
            <div className="flex items-center space-x-3">
              <Gift className="text-gold-500" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Gift Cards
              </h2>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[80vh]">
            <GiftCardSystem />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};