import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Star, Leaf, Award, Heart, Clock, ChefHat } from 'lucide-react';
import { MenuItem, useStore } from '../../store/useStore';
import { LazyImage } from '../Performance/LazyImage';
import { trackOrderItem } from '../Analytics/GoogleAnalytics';

interface MenuCardProps {
  item: MenuItem;
  featured?: boolean;
  viewMode?: 'grid' | 'list';
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, featured = false, viewMode = 'grid' }) => {
  const { addToCart } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const getDietaryIcon = (dietary: string) => {
    switch (dietary) {
      case 'vegetarian':
        return <Leaf className="text-green-500" size={16} />;
      case 'gluten-free':
        return <Award className="text-blue-500" size={16} />;
      case 'vegan':
        return <Heart className="text-purple-500" size={16} />;
      default:
        return null;
    }
  };

  const handleAddToCart = async () => {
    setIsAdding(true);
    addToCart(item);
    trackOrderItem(item);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 600));
    setIsAdding(false);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-500"
      >
        <div className="flex flex-col md:flex-row">
          <div className="relative md:w-1/3 h-64 md:h-auto overflow-hidden">
            <LazyImage
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
            {featured && (
              <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-lg">
                <Star size={16} className="mr-2" />
                Chef's Choice
              </div>
            )}
          </div>
          
          <div className="flex-1 p-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.name}
                </h3>
                <div className="flex items-center space-x-2 mb-3">
                  {item.dietary.map((dietary, index) => (
                    <div key={index} className="flex items-center" title={dietary}>
                      {getDietaryIcon(dietary)}
                    </div>
                  ))}
                  <span className="text-sm text-gray-500 dark:text-gray-400 capitalize bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="text-3xl font-bold text-amber-500">
                ${item.price}
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
              {item.description}
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {isAdding ? 'Adding...' : 'Add to Order'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -12, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl border border-gray-100 dark:border-gray-700 ${
        featured ? 'ring-2 ring-amber-400 ring-opacity-50' : ''
      }`}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <LazyImage
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Featured Badge */}
        <AnimatePresence>
          {featured && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-lg"
            >
              <Star size={14} className="mr-1" />
              Chef's Choice
            </motion.div>
          )}
        </AnimatePresence>

        {/* Price Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute top-4 right-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm text-gray-900 dark:text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg"
        >
          ${item.price}
        </motion.div>

        {/* Quick Add Button (appears on hover) */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              disabled={isAdding}
              className="absolute bottom-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              <AnimatePresence mode="wait">
                {isAdding ? (
                  <motion.div
                    key="loading"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                  >
                    <Clock size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="plus"
                    initial={{ rotate: -90 }}
                    animate={{ rotate: 0 }}
                  >
                    <Plus size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-amber-500 transition-colors duration-300">
            {item.name}
          </h3>
          <div className="flex space-x-1 ml-2">
            {item.dietary.map((dietary, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2 }}
                className="p-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                title={dietary}
              >
                {getDietaryIcon(dietary)}
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat size={16} className="text-amber-500" />
            <span className="text-sm text-gray-500 dark:text-gray-400 capitalize font-medium">
              {item.category}
            </span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={isAdding}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center space-x-2"
          >
            <AnimatePresence mode="wait">
              {isAdding ? (
                <motion.span
                  key="adding"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Adding...
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Add to Order
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Hover Effect Border */}
      <motion.div
        className="absolute inset-0 border-2 border-amber-400 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        animate={{
          boxShadow: isHovered 
            ? "0 0 30px rgba(245, 158, 11, 0.3)" 
            : "0 0 0px rgba(245, 158, 11, 0)"
        }}
      />
    </motion.div>
  );
};