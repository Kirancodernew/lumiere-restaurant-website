import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  Star, 
  Gift, 
  Crown, 
  Sparkles, 
  TrendingUp,
  Calendar,
  Coffee,
  Utensils,
  Wine
} from 'lucide-react';

interface LoyaltyTier {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  pointsRequired: number;
  benefits: string[];
  gradient: string;
}

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  category: 'dining' | 'experience' | 'merchandise';
  icon: React.ComponentType<any>;
  available: boolean;
}

export const LoyaltyProgram: React.FC = () => {
  const [userPoints, setUserPoints] = useState(1250);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const tiers: LoyaltyTier[] = [
    {
      name: 'Silver',
      icon: Star,
      color: 'text-gray-500',
      pointsRequired: 0,
      benefits: ['5% discount on meals', 'Birthday dessert', 'Priority seating'],
      gradient: 'from-gray-400 to-gray-600'
    },
    {
      name: 'Gold',
      icon: Award,
      color: 'text-gold-500',
      pointsRequired: 1000,
      benefits: ['10% discount on meals', 'Complimentary wine tasting', 'Chef table access', 'Free valet parking'],
      gradient: 'from-gold-400 to-gold-600'
    },
    {
      name: 'Platinum',
      icon: Crown,
      color: 'text-purple-500',
      pointsRequired: 2500,
      benefits: ['15% discount on meals', 'Private dining events', 'Personalized menu', 'Concierge service'],
      gradient: 'from-purple-400 to-purple-600'
    }
  ];

  const rewards: LoyaltyReward[] = [
    {
      id: '1',
      name: 'Complimentary Appetizer',
      description: 'Choose any appetizer from our menu',
      pointsCost: 250,
      category: 'dining',
      icon: Utensils,
      available: true
    },
    {
      id: '2',
      name: 'Wine Tasting for Two',
      description: 'Private wine tasting session with our sommelier',
      pointsCost: 500,
      category: 'experience',
      icon: Wine,
      available: true
    },
    {
      id: '3',
      name: 'Chef\'s Table Experience',
      description: 'Exclusive 7-course tasting menu at the chef\'s table',
      pointsCost: 1000,
      category: 'experience',
      icon: Crown,
      available: true
    },
    {
      id: '4',
      name: 'Lumière Coffee Beans',
      description: 'Premium coffee beans roasted exclusively for Lumière',
      pointsCost: 150,
      category: 'merchandise',
      icon: Coffee,
      available: true
    }
  ];

  const getCurrentTier = () => {
    return tiers
      .slice()
      .reverse()
      .find(tier => userPoints >= tier.pointsRequired) || tiers[0];
  };

  const getNextTier = () => {
    const currentTier = getCurrentTier();
    const currentIndex = tiers.findIndex(tier => tier.name === currentTier.name);
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null;
  };

  const getProgressToNextTier = () => {
    const nextTier = getNextTier();
    if (!nextTier) return 100;
    
    const currentTier = getCurrentTier();
    const progress = ((userPoints - currentTier.pointsRequired) / 
                     (nextTier.pointsRequired - currentTier.pointsRequired)) * 100;
    return Math.min(progress, 100);
  };

  const redeemReward = (reward: LoyaltyReward) => {
    if (userPoints >= reward.pointsCost) {
      setUserPoints(prev => prev - reward.pointsCost);
      // In a real app, this would call an API
      console.log('Reward redeemed:', reward);
    }
  };

  const currentTier = getCurrentTier();
  const nextTier = getNextTier();
  const progress = getProgressToNextTier();

  return (
    <div className="space-y-8">
      {/* Current Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 rounded-3xl p-8 border border-gold-200 dark:border-gold-800"
      >
        <div className="text-center mb-8">
          <div className={`w-20 h-20 bg-gradient-to-br ${currentTier.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
            <currentTier.icon size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {currentTier.name} Member
          </h2>
          <div className="text-4xl font-bold text-gold-600 dark:text-gold-400 mb-2">
            {userPoints.toLocaleString()}
          </div>
          <p className="text-gray-600 dark:text-gray-400">Loyalty Points</p>
        </div>

        {/* Progress to Next Tier */}
        {nextTier && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Progress to {nextTier.name}
              </span>
              <span className="text-sm text-gold-600 dark:text-gold-400 font-bold">
                {nextTier.pointsRequired - userPoints} points to go
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <motion.div
                className={`bg-gradient-to-r ${nextTier.gradient} h-3 rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Tier Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => setSelectedTier(selectedTier === tier.name ? null : tier.name)}
            className={`cursor-pointer bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
              currentTier.name === tier.name
                ? 'border-gold-400 ring-2 ring-gold-400/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gold-300 dark:hover:border-gold-700'
            }`}
          >
            <div className="text-center">
              <div className={`w-16 h-16 bg-gradient-to-br ${tier.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <tier.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {tier.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {tier.pointsRequired === 0 ? 'Starting tier' : `${tier.pointsRequired.toLocaleString()} points`}
              </p>
              
              {currentTier.name === tier.name && (
                <div className="bg-gold-100 dark:bg-gold-900/30 text-gold-800 dark:text-gold-200 px-3 py-1 rounded-full text-xs font-bold">
                  Current Tier
                </div>
              )}
            </div>

            <AnimatePresence>
              {selectedTier === tier.name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {tier.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <Sparkles size={12} className="text-gold-500" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Available Rewards */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Available <span className="text-gold-500">Rewards</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg transition-all duration-300 border ${
                userPoints >= reward.pointsCost
                  ? 'border-green-300 dark:border-green-700 hover:border-green-400'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  userPoints >= reward.pointsCost
                    ? 'bg-gradient-to-br from-green-400 to-green-600'
                    : 'bg-gradient-to-br from-gray-300 to-gray-500'
                }`}>
                  <reward.icon size={20} className="text-white" />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    {reward.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {reward.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star size={16} className="text-gold-500" />
                      <span className="font-bold text-gold-600 dark:text-gold-400">
                        {reward.pointsCost} points
                      </span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: userPoints >= reward.pointsCost ? 1.05 : 1 }}
                      whileTap={{ scale: userPoints >= reward.pointsCost ? 0.95 : 1 }}
                      onClick={() => redeemReward(reward)}
                      disabled={userPoints < reward.pointsCost}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                        userPoints >= reward.pointsCost
                          ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {userPoints >= reward.pointsCost ? 'Redeem' : 'Insufficient Points'}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};