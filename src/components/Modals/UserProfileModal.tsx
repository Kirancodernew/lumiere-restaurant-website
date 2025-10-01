import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, MapPin, Award, Heart, Clock, Edit3, Save, Camera } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const UserProfileModal: React.FC = () => {
  const { activeModal, setActiveModal, addNotification } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(() => {
    const authData = JSON.parse(localStorage.getItem('lumiere_auth') || '{}');
    return authData.user || {};
  });

  const isOpen = activeModal === 'profile';

  const handleSave = () => {
    // Update localStorage
    const authData = JSON.parse(localStorage.getItem('lumiere_auth') || '{}');
    authData.user = profileData;
    localStorage.setItem('lumiere_auth', JSON.stringify(authData));
    
    addNotification('success', 'Profile updated successfully!');
    setIsEditing(false);
  };

  const membershipBenefits = [
    'Priority reservations',
    'Exclusive menu previews',
    'Special event invitations',
    'Complimentary wine tastings',
    'Birthday celebration perks'
  ];

  const recentActivity = [
    { date: '2024-01-15', action: 'Dinner reservation', details: 'Table for 2 at 7:30 PM' },
    { date: '2024-01-10', action: 'Wine tasting event', details: 'Bordeaux Collection Evening' },
    { date: '2024-01-05', action: 'Order placed', details: 'Truffle Risotto, Wagyu Tenderloin' }
  ];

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
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center shadow-lg">
                  <User size={24} className="text-white" />
                </div>
                <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                  <Camera size={12} className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profileData.name || 'Guest User'}
                </h2>
                <div className="flex items-center space-x-2">
                  <Award size={16} className="text-gold-500" />
                  <span className="text-gold-600 dark:text-gold-400 font-medium">
                    Gold Member since {profileData.memberSince || '2024'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-2 px-4 py-2 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-medium transition-colors"
              >
                {isEditing ? <Save size={16} /> : <Edit3 size={16} />}
                <span>{isEditing ? 'Save' : 'Edit'}</span>
              </motion.button>
              <button
                onClick={() => setActiveModal(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Information */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.name || ''}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">
                          {profileData.name || 'Not provided'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <p className="text-gray-900 dark:text-white font-medium">
                        {profileData.email}
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={profileData.phone || ''}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">
                          {profileData.phone || 'Not provided'}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date of Birth
                      </label>
                      {isEditing ? (
                        <input
                          type="date"
                          value={profileData.dateOfBirth || ''}
                          onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500"
                        />
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">
                          {profileData.dateOfBirth || 'Not provided'}
                        </p>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSave}
                      className="mt-6 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                    >
                      Save Changes
                    </motion.button>
                  )}
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="w-10 h-10 bg-gradient-to-br from-gold-100 to-gold-200 dark:from-gold-900 dark:to-gold-800 rounded-full flex items-center justify-center">
                          <Clock size={16} className="text-gold-600 dark:text-gold-400" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {activity.action}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {activity.details}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {activity.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Membership Status */}
                <div className="bg-gradient-to-br from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20 rounded-2xl p-6 border border-gold-200 dark:border-gold-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Award size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Gold Member
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Enjoy exclusive benefits and priority access
                    </p>
                    <div className="text-2xl font-bold text-gold-600 dark:text-gold-400 mb-1">
                      1,250
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Loyalty Points
                    </p>
                  </div>
                </div>

                {/* Member Benefits */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Member Benefits
                  </h3>
                  <div className="space-y-3">
                    {membershipBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Heart size={16} className="text-gold-500" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveModal('reservation')}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white py-3 rounded-lg font-semibold transition-all duration-300"
                  >
                    Make Reservation
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full border border-gold-500 text-gold-600 dark:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20 py-3 rounded-lg font-semibold transition-all duration-300"
                  >
                    View Order History
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};