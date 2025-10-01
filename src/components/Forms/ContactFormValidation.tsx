import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { useFormValidation, FormField } from './FormValidation';
import { useStore } from '../../store/useStore';

export const ContactFormValidation: React.FC = () => {
  const { addNotification } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationRules = {
    name: {
      required: true,
      minLength: 2,
      maxLength: 50
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      custom: (value: string) => {
        if (value && !value.includes('@')) return 'Please enter a valid email address';
        return null;
      }
    },
    phone: {
      required: true,
      pattern: /^[\+]?[1-9][\d]{0,15}$/,
      custom: (value: string) => {
        if (value && value.length < 10) return 'Phone number must be at least 10 digits';
        return null;
      }
    },
    subject: {
      required: true,
      minLength: 5,
      maxLength: 100
    },
    message: {
      required: true,
      minLength: 10,
      maxLength: 1000
    }
  };

  const { errors, touched, validateForm, handleFieldChange, hasErrors } = useFormValidation(validationRules);

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    handleFieldChange(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm(formData)) {
      addNotification('error', 'Please fix the errors in the form before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      addNotification('success', 'Thank you for your message! We\'ll get back to you within 24 hours.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      addNotification('error', 'Failed to send message. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8"
    >
      <div className="flex items-center mb-6">
        <Send className="text-amber-500 mr-3" size={24} />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
          Send a Message
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            name="name"
            label="Full Name"
            value={formData.name}
            onChange={(value) => handleInputChange('name', value)}
            onBlur={() => handleFieldChange('name', formData.name)}
            error={errors.name}
            touched={touched.name}
            placeholder="Your full name"
            required
          />
          
          <FormField
            name="phone"
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(value) => handleInputChange('phone', value)}
            onBlur={() => handleFieldChange('phone', formData.phone)}
            error={errors.phone}
            touched={touched.phone}
            placeholder="(555) 123-4567"
            required
          />
        </div>

        <FormField
          name="email"
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={(value) => handleInputChange('email', value)}
          onBlur={() => handleFieldChange('email', formData.email)}
          error={errors.email}
          touched={touched.email}
          placeholder="your@email.com"
          required
        />

        <FormField
          name="subject"
          label="Subject"
          value={formData.subject}
          onChange={(value) => handleInputChange('subject', value)}
          onBlur={() => handleFieldChange('subject', formData.subject)}
          error={errors.subject}
          touched={touched.subject}
          placeholder="What can we help you with?"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Message <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              onBlur={() => handleFieldChange('message', formData.message)}
              placeholder="Tell us about your inquiry..."
              className={`w-full px-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all resize-none ${
                touched.message && errors.message
                  ? 'border-red-500 focus:ring-red-500/20'
                  : touched.message && !errors.message && formData.message
                  ? 'border-green-500 focus:ring-green-500/20'
                  : 'border-gray-300 dark:border-gray-600 focus:ring-gold-500/20 focus:border-gold-500'
              }`}
            />
            
            {/* Character Count */}
            <div className="absolute bottom-3 right-3 text-xs text-gray-500">
              {formData.message.length}/1000
            </div>
          </div>
          
          {touched.message && errors.message && (
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center space-x-1">
              <AlertCircle size={14} />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <motion.button
          whileHover={{ scale: hasErrors || isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: hasErrors || isSubmitting ? 1 : 0.98 }}
          type="submit"
          disabled={hasErrors || isSubmitting}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
            hasErrors || isSubmitting
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white shadow-lg hover:shadow-xl'
          }`}
        >
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>Send Message</span>
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};