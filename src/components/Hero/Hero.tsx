import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Play, Star, Award, Users, ChefHat } from 'lucide-react';

interface HeroProps {
  scrollToSection: (section: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroSlides = [
    {
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
      title: "Culinary Excellence",
      subtitle: "Where Art Meets Flavor"
    },
    {
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg",
      title: "Michelin Experience",
      subtitle: "Crafted to Perfection"
    },
    {
      image: "https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg",
      title: "Intimate Atmosphere",
      subtitle: "Unforgettable Moments"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={heroSlides[currentSlide].image}
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-8"
        >
          <Award className="text-amber-400" size={20} />
          <span className="text-sm font-medium tracking-wide">MICHELIN RECOMMENDED 2024</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mb-8"
        >
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light mb-6 tracking-tight">
            <span className="block text-white/90 font-extralight">L</span>
            <span className="block text-amber-400 font-bold -mt-4">umière</span>
          </h1>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-light text-white/90 tracking-wide"
            >
              {heroSlides[currentSlide].title}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl sm:text-2xl text-white/80 mb-12 leading-relaxed max-w-3xl mx-auto font-light"
        >
          Experience the pinnacle of culinary artistry where every dish tells a story of passion, 
          precision, and the world's finest ingredients.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245, 158, 11, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 shadow-2xl"
          >
            Reserve Your Experience
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('menu')}
            className="flex items-center justify-center space-x-3 border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300"
          >
            <Play size={20} />
            <span>Explore Menu</span>
          </motion.button>
        </motion.div>

        {/* Clean Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { icon: Award, number: '15+', label: 'Years Excellence' },
            { icon: Star, number: '4.9', label: 'Guest Rating' },
            { icon: Users, number: '50K+', label: 'Happy Guests' }
          ].map(({ icon: Icon, number, label }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-md rounded-full mb-3">
                <Icon className="text-amber-400" size={20} />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {number}
              </div>
              <div className="text-sm font-medium text-white/90">
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Simple Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-amber-400 scale-125' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={() => scrollToSection('menu')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-amber-400 transition-colors group"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <span className="text-sm font-medium mb-2 opacity-80 group-hover:opacity-100">Discover More</span>
          <ChevronDown size={32} className="group-hover:scale-110 transition-transform" />
        </motion.div>
      </motion.button>
    </section>
  );
};