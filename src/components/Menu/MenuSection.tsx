import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Star, ChefHat, Sparkles } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { MenuCard } from './MenuCard';
import { MenuCardSkeleton } from '../Common/LoadingSkeleton';
import { trackMenuView } from '../Analytics/GoogleAnalytics';

export const MenuSection: React.FC = () => {
  const { 
    menuItems, 
    selectedCategory, 
    setSelectedCategory, 
    searchTerm, 
    setSearchTerm 
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', name: 'All Items', icon: '🍽️', color: 'from-gray-500 to-gray-600' },
    { id: 'appetizer', name: 'Appetizers', icon: '🥗', color: 'from-green-500 to-green-600' },
    { id: 'main', name: 'Main Courses', icon: '🥩', color: 'from-red-500 to-red-600' },
    { id: 'dessert', name: 'Desserts', icon: '🍰', color: 'from-pink-500 to-pink-600' },
    { id: 'beverage', name: 'Beverages', icon: '🍷', color: 'from-purple-500 to-purple-600' }
  ];

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchTerm]);

  const featuredItems = useMemo(() => {
    return menuItems.filter(item => item.featured);
  }, [menuItems]);

  return (
    <section id="menu" className="py-24 bg-gradient-to-br from-gray-50 via-white to-amber-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <ChefHat size={16} />
            <span>CURATED BY OUR CHEFS</span>
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            Our <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">Menu</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover our carefully curated selection of dishes, where each creation represents 
            the perfect harmony of flavor, technique, and artistic presentation.
          </p>
        </motion.div>

        {/* Featured Items Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-3 mb-4">
              <Sparkles className="text-amber-500" size={28} />
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Chef's Signature Collection
              </h3>
              <Sparkles className="text-amber-500" size={28} />
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our most celebrated dishes, crafted with exceptional ingredients and innovative techniques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -10 }}
              >
                <MenuCard item={item} featured />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
              <input
                type="text"
                placeholder="Search our culinary creations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-6 py-5 text-lg border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`group relative flex items-center space-x-3 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 overflow-hidden ${
                  selectedCategory === category.id
                    ? 'text-white shadow-2xl transform scale-105'
                    : 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 shadow-lg hover:shadow-xl'
                }`}
               onClick={() => {
                 setSelectedCategory(category.id);
                 trackMenuView(category.id);
               }}
              >
                {selectedCategory === category.id && (
                  <motion.div
                    layoutId="categoryBackground"
                    className={`absolute inset-0 bg-gradient-to-r ${category.color}`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 text-2xl">{category.icon}</span>
                <span className="relative z-10">{category.name}</span>
                {selectedCategory === category.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute inset-0 bg-white/20 rounded-2xl"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory + searchTerm}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1 max-w-4xl mx-auto'
            }`}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
                whileHover={{ y: -8 }}
              >
                <MenuCard item={item} viewMode={viewMode} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No Results */}
        <AnimatePresence>
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-8">
                <Filter className="text-gray-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No dishes found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-md mx-auto">
                We couldn't find any dishes matching your criteria. Try adjusting your search or explore different categories.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
              >
                View All Items
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20 p-12 bg-gradient-to-r from-amber-50 via-white to-amber-50 dark:from-amber-900/10 dark:via-gray-800 dark:to-amber-900/10 rounded-3xl border border-amber-200/50 dark:border-amber-800/30"
        >
          <Star className="text-amber-500 mx-auto mb-6" size={48} />
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Experience Culinary Excellence?
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Reserve your table now and let our chefs take you on an unforgettable gastronomic journey.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245, 158, 11, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-xl"
          >
            Reserve Your Experience
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};