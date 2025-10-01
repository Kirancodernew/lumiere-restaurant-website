import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowLeft, Calendar, CreditCard, Users, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../SEO/SEOHead';

export const TermsOfService: React.FC = () => {
  const sections = [
    {
      icon: Calendar,
      title: 'Reservations & Cancellations',
      content: [
        'Reservations are confirmed upon receipt of confirmation email',
        'Cancellations must be made at least 24 hours in advance',
        'No-show reservations may incur a $50 per person charge',
        'Large parties (8+ guests) require a deposit and signed agreement'
      ]
    },
    {
      icon: CreditCard,
      title: 'Payment & Pricing',
      content: [
        'Menu prices are subject to change without notice',
        'All prices are exclusive of taxes and gratuity',
        'We accept major credit cards and cash',
        'Gift cards are non-refundable and do not expire'
      ]
    },
    {
      icon: Users,
      title: 'Dining Policies',
      content: [
        'Smart casual dress code is required',
        'Children are welcome but must be supervised at all times',
        'Outside food and beverages are not permitted',
        'We reserve the right to refuse service for inappropriate behavior'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Liability & Disclaimers',
      content: [
        'Lumière is not liable for personal items lost or stolen on premises',
        'Please inform staff of any food allergies or dietary restrictions',
        'We cannot guarantee complete allergen-free preparation',
        'Photography for commercial use requires prior written consent'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Terms of Service - Lumière Restaurant"
        description="Read the terms and conditions for dining at Lumière Restaurant."
      />
      
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center space-x-2 text-gold-400 hover:text-gold-300 mb-8 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back to Lumière</span>
            </motion.button>
          </Link>

          <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="text-white" size={24} />
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-slate-400 text-lg">
            Last updated: January 2024
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-8"
        >
          <p className="text-slate-300 leading-relaxed text-lg">
            Welcome to Lumière Restaurant. By making a reservation or dining with us, you agree to 
            comply with and be bound by the following terms and conditions. Please review these 
            terms carefully before using our services.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                  <section.icon className="text-white" size={20} />
                </div>
                <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              </div>
              
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gold-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-slate-300 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 backdrop-blur-md rounded-2xl p-8 border border-gold-400/30 mt-12 text-center"
        >
          <h3 className="text-xl font-bold text-white mb-4">Questions About Our Terms?</h3>
          <p className="text-slate-300 mb-6">
            If you have any questions about these Terms of Service, please contact our management team.
          </p>
          <a
            href="mailto:legal@lumiere.com"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
          >
            <span>Contact Legal Team</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};