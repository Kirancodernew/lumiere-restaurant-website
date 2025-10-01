import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Photos', icon: '📸' },
    { id: 'food', name: 'Cuisine', icon: '🍽️' },
    { id: 'interior', name: 'Ambiance', icon: '🏛️' },
    { id: 'events', name: 'Events', icon: '🎉' },
    { id: 'team', name: 'Our Team', icon: '👨‍🍳' }
  ];

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg',
      category: 'food',
      title: 'Signature Truffle Risotto',
      description: 'Our most celebrated dish featuring premium black truffles'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg',
      category: 'interior',
      title: 'Main Dining Room',
      description: 'Elegant atmosphere with warm lighting and sophisticated decor'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg',
      category: 'food',
      title: 'Wagyu Beef Tenderloin',
      description: 'Premium A5 wagyu prepared to perfection'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/2834914/pexels-photo-2834914.jpeg',
      category: 'team',
      title: 'Chef Alessandro',
      description: 'Our executive chef crafting culinary masterpieces'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      category: 'events',
      title: 'Private Dining',
      description: 'Intimate setting for special celebrations'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg',
      category: 'food',
      title: 'Pan-Seared Scallops',
      description: 'Fresh diver scallops with seasonal accompaniments'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
      category: 'interior',
      title: 'Wine Cellar',
      description: 'Our extensive collection of premium wines'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/1850270/pexels-photo-1850270.jpeg',
      category: 'events',
      title: 'Wine Tasting Event',
      description: 'Exclusive wine tasting with our sommelier'
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
      category: 'food',
      title: 'Chocolate Soufflé',
      description: 'Decadent dessert with vanilla bean ice cream'
    },
    {
      id: 10,
      src: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg',
      category: 'team',
      title: 'Pastry Chef Yuki',
      description: 'Creating artistic desserts with precision'
    },
    {
      id: 11,
      src: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg',
      category: 'interior',
      title: 'Chef\'s Table',
      description: 'Front-row seats to culinary artistry'
    },
    {
      id: 12,
      src: 'https://images.pexels.com/photos/1833336/pexels-photo-1833336.jpeg',
      category: 'food',
      title: 'Tuna Tartare',
      description: 'Fresh yellowfin tuna with citrus ponzu'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Camera size={16} />
            <span>VISUAL JOURNEY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Gallery & <span className="text-amber-500">Moments</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Step into our world through captivating visuals that showcase our culinary artistry, 
            elegant ambiance, and memorable dining experiences.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 shadow-md'
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>

                  {/* View Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ImageIcon size={20} className="text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute -top-12 right-0 text-white hover:text-amber-400 transition-colors z-10"
                >
                  <X size={32} />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 transition-colors z-10 p-2 bg-black/30 rounded-full backdrop-blur-sm"
                >
                  <ChevronLeft size={32} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 transition-colors z-10 p-2 bg-black/30 rounded-full backdrop-blur-sm"
                >
                  <ChevronRight size={32} />
                </button>

                {/* Image */}
                <div className="relative">
                  <img
                    src={filteredImages[selectedImage].src}
                    alt={filteredImages[selectedImage].title}
                    className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                  />
                  
                  {/* Image Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
                    <h3 className="text-2xl font-bold mb-2">
                      {filteredImages[selectedImage].title}
                    </h3>
                    <p className="text-lg opacity-90">
                      {filteredImages[selectedImage].description}
                    </p>
                  </div>
                </div>

                {/* Image Counter */}
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-white text-sm">
                  {selectedImage + 1} of {filteredImages.length}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};