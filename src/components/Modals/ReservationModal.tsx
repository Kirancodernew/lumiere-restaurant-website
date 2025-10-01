import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, MapPin, Phone, Mail, User } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { format, addDays } from 'date-fns';

export const ReservationModal: React.FC = () => {
  const { 
    activeModal, 
    setActiveModal, 
    reservation, 
    updateReservation,
    availableTimes,
    selectedDate,
    setSelectedDate,
    addNotification 
  } = useStore();

  const [step, setStep] = useState(1);
  const isOpen = activeModal === 'reservation';

  const occasions = [
    'Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 
    'Celebration', 'Family Gathering', 'Other'
  ];

  const seatingPreferences = [
    'Window Table', 'Quiet Corner', 'Bar Seating', 'Private Booth', 'No Preference'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Nut Allergy', 'Dairy-Free', 'Other'
  ];

  const handleSubmit = () => {
    addNotification('success', 'Reservation request submitted! We\'ll confirm within 2 hours.');
    setActiveModal(null);
    setStep(1);
  };

  const nextWeekDates = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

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
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <Calendar className="text-amber-500" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Reserve Your Table
              </h2>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Step {step} of 3
              </span>
              <span className="text-sm text-gray-500">
                {step === 1 && 'Date & Time'}
                {step === 2 && 'Guest Details'}
                {step === 3 && 'Preferences'}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full"
                initial={{ width: '33%' }}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Select Date
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {nextWeekDates.map((date) => (
                      <motion.button
                        key={date.toISOString()}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setSelectedDate(format(date, 'yyyy-MM-dd'));
                          updateReservation({ date: format(date, 'yyyy-MM-dd') });
                        }}
                        className={`p-3 rounded-xl text-center transition-all ${
                          selectedDate === format(date, 'yyyy-MM-dd')
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        <div className="text-sm font-medium">
                          {format(date, 'EEE')}
                        </div>
                        <div className="text-lg font-bold">
                          {format(date, 'd')}
                        </div>
                        <div className="text-xs">
                          {format(date, 'MMM')}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Available Times
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      {availableTimes.map((timeSlot) => (
                        <motion.button
                          key={timeSlot.time}
                          whileHover={{ scale: timeSlot.available ? 1.05 : 1 }}
                          whileTap={{ scale: timeSlot.available ? 0.95 : 1 }}
                          onClick={() => timeSlot.available && updateReservation({ time: timeSlot.time })}
                          disabled={!timeSlot.available}
                          className={`p-3 rounded-xl text-center transition-all ${
                            reservation.time === timeSlot.time
                              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                              : timeSlot.available
                              ? 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                              : 'bg-gray-50 dark:bg-gray-900 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <div className="font-semibold">{timeSlot.time}</div>
                          <div className="text-xs">
                            {timeSlot.available ? `${timeSlot.tables} tables` : 'Booked'}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Party Size
                  </label>
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <motion.button
                        key={num}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateReservation({ guests: num })}
                        className={`p-3 rounded-xl text-center font-semibold transition-all ${
                          reservation.guests === num
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        {num}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <User size={16} className="inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reservation.name || ''}
                      onChange={(e) => updateReservation({ name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Mail size={16} className="inline mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={reservation.email || ''}
                      onChange={(e) => updateReservation({ email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Phone size={16} className="inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={reservation.phone || ''}
                    onChange={(e) => updateReservation({ phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Special Occasion
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {occasions.map((occasion) => (
                      <motion.button
                        key={occasion}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => updateReservation({ occasion })}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          reservation.occasion === occasion
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        {occasion}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Seating Preference
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {seatingPreferences.map((preference) => (
                      <motion.button
                        key={preference}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => updateReservation({ seatingPreference: preference })}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          reservation.seatingPreference === preference
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        {preference}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Dietary Restrictions
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {dietaryOptions.map((dietary) => (
                      <motion.button
                        key={dietary}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          const current = reservation.dietaryRestrictions || [];
                          const updated = current.includes(dietary)
                            ? current.filter(d => d !== dietary)
                            : [...current, dietary];
                          updateReservation({ dietaryRestrictions: updated });
                        }}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          reservation.dietaryRestrictions?.includes(dietary)
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                        }`}
                      >
                        {dietary}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={reservation.specialRequests || ''}
                    onChange={(e) => updateReservation({ specialRequests: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Any special requests, allergies, or additional information..."
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              {step > 1 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Previous
                </motion.button>
              )}
              
              <div className="flex-1" />
              
              {step < 3 ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(step + 1)}
                  disabled={
                    (step === 1 && (!selectedDate || !reservation.time || !reservation.guests)) ||
                    (step === 2 && (!reservation.name || !reservation.email || !reservation.phone))
                  }
                  className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white rounded-xl font-semibold transition-all duration-300"
                >
                  Confirm Reservation
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};