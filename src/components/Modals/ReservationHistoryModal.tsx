import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, MapPin, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { format, parseISO } from 'date-fns';

export const ReservationHistoryModal: React.FC = () => {
  const { activeModal, setActiveModal, addNotification } = useStore();
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const isOpen = activeModal === 'reservationHistory';

  const reservationHistory = [
    {
      id: 'RES-2024-001',
      date: '2024-01-20',
      time: '19:30',
      guests: 2,
      status: 'confirmed',
      tableNumber: 'T-12',
      occasion: 'Anniversary',
      specialRequests: 'Window table, champagne service',
      confirmationCode: 'LUM2024001'
    },
    {
      id: 'RES-2024-002',
      date: '2024-01-15',
      time: '20:00',
      guests: 4,
      status: 'completed',
      tableNumber: 'T-08',
      occasion: 'Business Dinner',
      specialRequests: 'Quiet area, wine pairing',
      confirmationCode: 'LUM2024002'
    },
    {
      id: 'RES-2024-003',
      date: '2024-01-10',
      time: '18:30',
      guests: 6,
      status: 'completed',
      tableNumber: 'T-15',
      occasion: 'Family Celebration',
      specialRequests: 'Birthday dessert, high chair needed',
      confirmationCode: 'LUM2024003'
    },
    {
      id: 'RES-2024-004',
      date: '2024-01-05',
      time: '19:00',
      guests: 2,
      status: 'cancelled',
      tableNumber: null,
      occasion: 'Date Night',
      specialRequests: 'None',
      confirmationCode: 'LUM2024004'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Reservations', count: reservationHistory.length },
    { id: 'upcoming', label: 'Upcoming', count: reservationHistory.filter(r => r.status === 'confirmed').length },
    { id: 'completed', label: 'Completed', count: reservationHistory.filter(r => r.status === 'completed').length },
    { id: 'cancelled', label: 'Cancelled', count: reservationHistory.filter(r => r.status === 'cancelled').length }
  ];

  const filteredReservations = selectedFilter === 'all' 
    ? reservationHistory 
    : reservationHistory.filter(reservation => {
        if (selectedFilter === 'upcoming') return reservation.status === 'confirmed';
        return reservation.status === selectedFilter;
      });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="text-green-500" size={20} />;
      case 'completed': return <CheckCircle className="text-blue-500" size={20} />;
      case 'cancelled': return <XCircle className="text-red-500" size={20} />;
      default: return <AlertCircle className="text-yellow-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
    }
  };

  const handleCancelReservation = (reservationId: string) => {
    addNotification('success', 'Reservation cancelled successfully. We hope to see you again soon!');
    // In a real app, this would update the backend
  };

  const handleModifyReservation = (reservationId: string) => {
    setActiveModal('reservation');
    addNotification('info', 'Modify your reservation details below.');
  };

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
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gold-50 to-amber-50 dark:from-gold-900/20 dark:to-amber-900/20">
            <div className="flex items-center space-x-3">
              <Calendar className="text-gold-500" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                My Reservations
              </h2>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Filters */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap gap-3">
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedFilter === filter.id
                      ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                    {filter.count}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Reservations List */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              {filteredReservations.map((reservation, index) => (
                <motion.div
                  key={reservation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Reservation Details */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(reservation.status)}
                          <div>
                            <h3 className="font-bold text-gray-900 dark:text-white">
                              Reservation #{reservation.id}
                            </h3>
                            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                              {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900 dark:text-white">
                            {format(parseISO(reservation.date), 'MMM dd, yyyy')}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {reservation.time}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users size={16} className="text-gold-500" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}
                          </span>
                        </div>
                        {reservation.tableNumber && (
                          <div className="flex items-center space-x-2">
                            <MapPin size={16} className="text-gold-500" />
                            <span className="text-gray-700 dark:text-gray-300">
                              Table {reservation.tableNumber}
                            </span>
                          </div>
                        )}
                        {reservation.occasion && (
                          <div className="flex items-center space-x-2">
                            <Calendar size={16} className="text-gold-500" />
                            <span className="text-gray-700 dark:text-gray-300">
                              {reservation.occasion}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center space-x-2">
                          <Phone size={16} className="text-gold-500" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {reservation.confirmationCode}
                          </span>
                        </div>
                      </div>

                      {reservation.specialRequests && (
                        <div className="bg-gold-50 dark:bg-gold-900/20 rounded-lg p-3">
                          <p className="text-sm text-gold-800 dark:text-gold-200">
                            <strong>Special Requests:</strong> {reservation.specialRequests}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col space-y-3">
                      {reservation.status === 'confirmed' && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleModifyReservation(reservation.id)}
                            className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white py-3 rounded-lg font-semibold transition-all duration-300"
                          >
                            Modify
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleCancelReservation(reservation.id)}
                            className="w-full border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 py-3 rounded-lg font-semibold transition-all duration-300"
                          >
                            Cancel
                          </motion.button>
                        </>
                      )}
                      {reservation.status === 'completed' && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white py-3 rounded-lg font-semibold transition-all duration-300"
                        >
                          Book Again
                        </motion.button>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 py-3 rounded-lg font-semibold transition-all duration-300"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredReservations.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="mx-auto text-gray-400 mb-4" size={64} />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No reservations found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {selectedFilter === 'all' 
                    ? "You haven't made any reservations yet." 
                    : `No ${selectedFilter} reservations found.`}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveModal('reservation')}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Make a Reservation
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};