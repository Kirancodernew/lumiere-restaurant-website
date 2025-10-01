import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft, Eye, Lock, Database, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../SEO/SEOHead';

export const PrivacyPolicy: React.FC = () => {
  const sections = [
    {
      icon: Eye,
      title: 'Information We Collect',
      content: [
        'Personal information you provide when making reservations (name, email, phone)',
        'Dining preferences and special dietary requirements',
        'Payment information for orders and reservations',
        'Communication preferences for newsletters and promotions'
      ]
    },
    {
      icon: Database,
      title: 'How We Use Your Information',
      content: [
        'Process and confirm your reservations and orders',
        'Provide personalized dining recommendations',
        'Send important updates about your reservations',
        'Improve our services and menu offerings'
      ]
    },
    {
      icon: Lock,
      title: 'Data Protection',
      content: [
        'We use industry-standard encryption to protect your data',
        'Your payment information is processed securely through trusted providers',
        'We never sell or share your personal information with third parties',
        'Regular security audits ensure your data remains safe'
      ]
    },
    {
      icon: Users,
      title: 'Your Rights',
      content: [
        'Access and review your personal information',
        'Request corrections to inaccurate data',
        'Delete your account and associated data',
        'Opt-out of marketing communications at any time'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Privacy Policy - Lumière Restaurant"
        description="Learn how Lumière Restaurant protects your privacy and handles your personal information."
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
            <Shield className="text-white" size={24} />
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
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
            At Lumière Restaurant, we are committed to protecting your privacy and ensuring the security 
            of your personal information. This Privacy Policy explains how we collect, use, and safeguard 
            your data when you visit our website or dine with us.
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
          <h3 className="text-xl font-bold text-white mb-4">Questions About Your Privacy?</h3>
          <p className="text-slate-300 mb-6">
            If you have any questions about this Privacy Policy or how we handle your data, 
            please don't hesitate to contact us.
          </p>
          <a
            href="mailto:privacy@lumiere.com"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
          >
            <span>Contact Privacy Team</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};