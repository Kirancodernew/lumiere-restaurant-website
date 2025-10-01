import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Calendar, Clock, Star, Download, Filter } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const OrderHistoryModal: React.FC = () => {
  const { activeModal, setActiveModal } = useStore();
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const isOpen = activeModal === 'orderHistory';

  const orderHistory = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      time: '19:30',
      status: 'completed',
      total: 156.50,
      items: [
        { name: 'Truffle Risotto', quantity: 1, price: 48 },
        { name: 'Wagyu Beef Tenderloin', quantity: 1, price: 85 },
        { name: 'Chocolate Soufflé', quantity: 2, price: 18 }
      ],
      rating: 5,
      type: 'dine-in'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-10',
      time: '20:00',
      status: 'completed',
      total: 89.00,
      items: [
        { name: 'Pan-Seared Scallops', quantity: 1, price: 36 },
        { name: 'Lobster Thermidor', quantity: 1, price: 65 }
      ],
      rating: 5,
      type: 'dine-in'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-05',
      time: '18:15',
      status: 'completed',
      total: 43.00,
      items: [
        { name: 'Tuna Tartare', quantity: 1, price: 28 },
        { name: 'Tiramisu', quantity: 1, price: 15 }
      ],
      rating: 4,
      type: 'takeaway'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Orders', count: orderHistory.length },
    { id: 'dine-in', label: 'Dine-in', count: orderHistory.filter(o => o.type === 'dine-in').length },
    { id: 'takeaway', label: 'Takeaway', count: orderHistory.filter(o => o.type === 'takeaway').length }
  ];

  const filteredOrders = selectedFilter === 'all' 
    ? orderHistory 
    : orderHistory.filter(order => order.type === selectedFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={`${
          i < rating 
            ? 'text-gold-400 fill-current' 
            : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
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
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="text-gold-500" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Order History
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
            <div className="flex items-center space-x-4">
              <Filter size={20} className="text-gray-500" />
              <div className="flex space-x-2">
                {filters.map((filter) => (
                  <motion.button
                    key={filter.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedFilter === filter.id
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white'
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
          </div>

          {/* Orders List */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              {filteredOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Order Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          Order #{order.id}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <Calendar size={14} />
                          <span>{order.date}</span>
                          <Clock size={14} />
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        ${order.total.toFixed(2)}
                      </div>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 bg-gold-100 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400 rounded-full flex items-center justify-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <span className="text-gray-900 dark:text-white font-medium">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-gray-600 dark:text-gray-400 font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Your rating:</span>
                      <div className="flex">
                        {renderStars(order.rating)}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <Download size={14} />
                        <span className="text-sm">Receipt</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white rounded-lg text-sm font-medium transition-all duration-300"
                      >
                        Reorder
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <ShoppingBag className="mx-auto text-gray-400 mb-4" size={64} />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No orders found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {selectedFilter === 'all' 
                    ? "You haven't placed any orders yet." 
                    : `No ${selectedFilter} orders found.`}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};