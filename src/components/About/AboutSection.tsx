import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Heart } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { LazyImage } from '../Performance/LazyImage';

export const AboutSection: React.FC = () => {
  const { chefs } = useStore();

  const features = [
    {
      icon: Award,
      title: 'Michelin Experience',
      description: 'Our chefs bring years of experience from Michelin-starred establishments worldwide.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'A passionate team dedicated to creating unforgettable dining experiences.'
    },
    {
      icon: Clock,
      title: 'Time-Honored Traditions',
      description: 'We honor classic techniques while embracing modern culinary innovation.'
    },
    {
      icon: Heart,
      title: 'Passion for Quality',
      description: 'Every ingredient is carefully selected for its quality, origin, and flavor profile.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-amber-500">Story</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Born from a passion for culinary excellence, Lumière represents the perfect harmony 
            between tradition and innovation in fine dining.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              A Culinary Journey
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Founded in 2009, Lumière began as a dream to create a dining experience that transcends 
              the ordinary. Our founder, inspired by travels across Europe and Asia, envisioned a 
              restaurant where exceptional cuisine meets warm hospitality.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Today, we continue that vision by sourcing the finest ingredients from local farms and 
              trusted suppliers, crafting each dish with meticulous attention to detail, and serving 
              our guests in an atmosphere of refined elegance.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Every plate tells a story of dedication, creativity, and the relentless pursuit of 
              perfection that defines the Lumière experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <LazyImage
              src="https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg"
              alt="Restaurant Interior"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-amber-500 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">15+</span>
            </div>
            <div className="absolute -bottom-3 -left-3 w-24 h-24 bg-amber-400 rounded-2xl -z-10" />
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg"
            >
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-amber-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Chefs Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Meet Our <span className="text-amber-500">Culinary Team</span>
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our talented chefs bring together diverse culinary backgrounds and shared passion 
            for creating exceptional dining experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chefs.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="h-64 overflow-hidden">
                <LazyImage
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {chef.name}
                </h4>
                <p className="text-amber-500 font-semibold mb-3">
                  {chef.title}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {chef.bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {chef.specialties.map((specialty, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};