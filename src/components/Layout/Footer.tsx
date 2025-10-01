import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Award, Star, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-sky-500' }
  ];

  const contactInfo = [
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: Mail, text: 'info@lumiere.com', href: 'mailto:info@lumiere.com' },
    { icon: MapPin, text: '123 Gourmet Street, NYC 10001', href: '#' }
  ];

  const hours = [
    { day: 'Monday - Thursday', time: '5:00 PM - 10:00 PM' },
    { day: 'Friday - Saturday', time: '5:00 PM - 11:00 PM' },
    { day: 'Sunday', time: '4:00 PM - 9:00 PM' }
  ];

  const awards = [
    { icon: Award, text: 'Michelin Recommended' },
    { icon: Star, text: 'James Beard Nominee' },
    { icon: Heart, text: 'OpenTable Diners\' Choice' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-4">
                Lumière
              </div>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mb-4" />
            </motion.div>
            
            <p className="text-gray-300 leading-relaxed text-lg">
              Where culinary artistry meets exceptional hospitality. Experience the pinnacle of fine dining 
              in the heart of the city.
            </p>
            
            {/* Awards */}
            <div className="space-y-3">
              {awards.map(({ icon: Icon, text }) => (
                <motion.div
                  key={text}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-amber-400"
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{text}</span>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center hover:from-amber-500 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-glow ${color}`}
                  aria-label={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-amber-400 mb-6">Get in Touch</h3>
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, text, href }) => (
                <motion.a
                  key={text}
                  href={href}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="group flex items-center space-x-4 text-gray-300 hover:text-white transition-all duration-300 p-3 rounded-xl hover:bg-white/5"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-full flex items-center justify-center group-hover:from-amber-500/30 group-hover:to-amber-600/30 transition-all duration-300">
                    <Icon size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="font-medium text-white group-hover:text-amber-400 transition-colors">
                      {text}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <Clock className="text-amber-400" size={24} />
              <h3 className="text-2xl font-bold text-amber-400">Hours</h3>
            </div>
            <div className="space-y-4">
              {hours.map(({ day, time }) => (
                <motion.div
                  key={day}
                  whileHover={{ x: 5 }}
                  className="p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  <div className="font-semibold text-white mb-1">{day}</div>
                  <div className="text-amber-400 font-medium">{time}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-amber-400 mb-6">Stay Connected</h3>
            <p className="text-gray-300 leading-relaxed">
              Subscribe to our newsletter for exclusive events, seasonal menus, and special offers.
            </p>
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-4 bg-white/10 backdrop-blur-sm border border-gray-600 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent rounded-xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(245, 158, 11, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg"
              >
                Subscribe Now
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-16 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-center md:text-left">
              <p>&copy; 2024 Lumière Restaurant. All rights reserved.</p>
              <p className="text-sm mt-1">Crafted with passion for culinary excellence.</p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <motion.a
                whileHover={{ color: '#f59e0b' }}
                href="/privacy"
                className="hover:text-amber-400 transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                whileHover={{ color: '#f59e0b' }}
                href="/terms"
                className="hover:text-amber-400 transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                whileHover={{ color: '#f59e0b' }}
                href="#"
                className="hover:text-amber-400 transition-colors"
              >
                Accessibility
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-600/5 to-transparent rounded-full blur-3xl" />
    </footer>
  );
};