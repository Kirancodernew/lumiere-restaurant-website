import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Car, Train, Plane, Navigation } from 'lucide-react';
import { RealMap } from './RealMap';

export const LocationSection: React.FC = () => {
  const locationDetails = [
    {
      icon: MapPin,
      title: 'Address',
      info: '123 Gourmet Street',
      subInfo: 'Manhattan, NYC 10001',
      color: 'text-red-500'
    },
    {
      icon: Phone,
      title: 'Reservations',
      info: '+1 (555) 123-4567',
      subInfo: 'Available 24/7',
      color: 'text-green-500'
    },
    {
      icon: Clock,
      title: 'Hours',
      info: 'Mon-Thu: 5PM-10PM',
      subInfo: 'Fri-Sat: 5PM-11PM, Sun: 4PM-9PM',
      color: 'text-blue-500'
    },
    {
      icon: Mail,
      title: 'Email',
      info: 'info@lumiere.com',
      subInfo: 'We respond within 2 hours',
      color: 'text-purple-500'
    }
  ];

  const transportOptions = [
    {
      icon: Car,
      title: 'By Car',
      description: 'Valet parking available',
      details: '15 minutes from Times Square'
    },
    {
      icon: Train,
      title: 'By Subway',
      description: '2 blocks from Union Square',
      details: 'Lines 4, 5, 6, L, N, Q, R, W'
    },
    {
      icon: Plane,
      title: 'From Airport',
      description: '45 minutes from JFK',
      details: '35 minutes from LaGuardia'
    }
  ];

  const nearbyLandmarks = [
    { name: 'Union Square Park', distance: '2 blocks', time: '3 min walk' },
    { name: 'Madison Square Garden', distance: '0.8 miles', time: '15 min walk' },
    { name: 'Empire State Building', distance: '1.2 miles', time: '20 min walk' },
    { name: 'Times Square', distance: '1.5 miles', time: '8 min by taxi' }
  ];

  return (
    <section id="location" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Navigation size={16} />
            <span>FIND US</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Visit <span className="text-amber-500">Lumière</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Located in the heart of Manhattan, Lumière offers an easily accessible fine dining experience 
            in one of the city's most vibrant neighborhoods.
          </p>
        </motion.div>

        {/* Contact Information Cards - Above Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {locationDetails.map((detail, index) => (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-gold-100 to-gold-200 dark:from-gold-900 dark:to-gold-800">
                  <detail.icon size={16} className="text-gold-600 dark:text-gold-400" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  {detail.title}
                </h3>
              </div>
              <p className="text-sm text-gray-900 dark:text-white font-medium mb-1">
                {detail.info}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {detail.subInfo}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Map Section - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <RealMap />
        </motion.div>

        {/* Transportation Options */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            How to <span className="text-amber-500">Reach Us</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transportOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-gold-100 to-gold-200 dark:from-gold-900 dark:to-gold-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <option.icon size={24} className="text-gold-600 dark:text-gold-400" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {option.title}
                </h4>
                <p className="text-gray-700 dark:text-gray-300 mb-1 font-medium">
                  {option.description}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {option.details}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Nearby Landmarks */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-3xl p-8"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Nearby <span className="text-amber-500">Landmarks</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nearbyLandmarks.map((landmark, index) => (
              <motion.div
                key={landmark.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <h4 className="font-bold text-gray-900 dark:text-white mb-1 text-sm">
                  {landmark.name}
                </h4>
                <p className="text-gold-600 dark:text-gold-400 font-medium mb-1 text-xs">
                  {landmark.distance}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {landmark.time}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};