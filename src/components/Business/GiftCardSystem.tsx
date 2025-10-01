import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, CreditCard, Mail, Calendar, Heart, Star, Crown } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useFormValidation, FormField } from '../Forms/FormValidation';

export const GiftCardSystem: React.FC = () => {
  const { addNotification } = useStore();
  const [step, setStep] = useState(1);
  const [giftCardData, setGiftCardData] = useState({
    amount: 100,
    recipientName: '',
    recipientEmail: '',
    senderName: '',
    message: '',
    deliveryDate: '',
    design: 'classic'
  });

  const predefinedAmounts = [50, 100, 150, 200, 250];
  const designs = [
    { id: 'classic', name: 'Classic Gold', gradient: 'from-gold-400 to-gold-600', icon: Star },
    { id: 'romantic', name: 'Romantic', gradient: 'from-rose-400 to-pink-600', icon: Heart },
    { id: 'premium', name: 'Premium', gradient: 'from-purple-400 to-purple-600', icon: Crown }
  ];

  const validationRules = {
    recipientName: { required: true, minLength: 2 },
    recipientEmail: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    senderName: { required: true, minLength: 2 },
    message: { maxLength: 200 },
    deliveryDate: { required: true }
  };

  const { errors, touched, validateForm, handleFieldChange } = useFormValidation(validationRules);

  const handleInputChange = (field: string, value: any) => {
    setGiftCardData(prev => ({ ...prev, [field]: value }));
    handleFieldChange(field, value);
  };

  const handlePurchase = async () => {
    if (!validateForm(giftCardData)) {
      addNotification('error', 'Please fill in all required fields correctly.');
      return;
    }

    // Simulate payment processing
    addNotification('success', 'Gift card purchased successfully! Confirmation email sent.');
    
    // Reset form
    setGiftCardData({
      amount: 100,
      recipientName: '',
      recipientEmail: '',
      senderName: '',
      message: '',
      deliveryDate: '',
      design: 'classic'
    });
    setStep(1);
  };

  const selectedDesign = designs.find(d => d.id === giftCardData.design) || designs[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Gift size={24} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Lumière Gift Cards
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Share the gift of exceptional dining with your loved ones
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              step >= stepNum 
                ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
            }`}>
              {stepNum}
            </div>
            {stepNum < 3 && (
              <div className={`w-16 h-1 mx-2 ${
                step > stepNum ? 'bg-gold-500' : 'bg-gray-200 dark:bg-gray-700'
              }`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gift Card Preview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Preview</h3>
          
          <motion.div
            whileHover={{ scale: 1.02, rotateY: 5 }}
            className={`relative w-full h-64 bg-gradient-to-br ${selectedDesign.gradient} rounded-2xl shadow-2xl overflow-hidden`}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>

            <div className="relative p-8 h-full flex flex-col justify-between text-white">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <selectedDesign.icon size={24} />
                  <span className="text-2xl font-bold">Lumière</span>
                </div>
                <p className="text-sm opacity-90">Gift Card</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  ${giftCardData.amount}
                </div>
                {giftCardData.recipientName && (
                  <p className="text-lg opacity-90">
                    For {giftCardData.recipientName}
                  </p>
                )}
              </div>
              
              <div className="text-right">
                <p className="text-xs opacity-75">
                  Valid for 2 years from purchase
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Choose Amount & Design
              </h3>
              
              {/* Amount Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                  Gift Card Amount
                </label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <motion.button
                      key={amount}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setGiftCardData(prev => ({ ...prev, amount }))}
                      className={`p-3 rounded-xl font-semibold transition-all ${
                        giftCardData.amount === amount
                          ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      ${amount}
                    </motion.button>
                  ))}
                </div>
                
                <input
                  type="number"
                  min="25"
                  max="1000"
                  value={giftCardData.amount}
                  onChange={(e) => setGiftCardData(prev => ({ ...prev, amount: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500"
                  placeholder="Custom amount"
                />
              </div>

              {/* Design Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                  Choose Design
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {designs.map((design) => (
                    <motion.button
                      key={design.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setGiftCardData(prev => ({ ...prev, design: design.id }))}
                      className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${
                        giftCardData.design === design.id
                          ? 'bg-gold-50 dark:bg-gold-900/20 border-2 border-gold-400'
                          : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${design.gradient} rounded-full flex items-center justify-center`}>
                        <design.icon size={20} className="text-white" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {design.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Recipient Details
              </h3>
              
              <FormField
                name="recipientName"
                label="Recipient Name"
                value={giftCardData.recipientName}
                onChange={(value) => handleInputChange('recipientName', value)}
                error={errors.recipientName}
                touched={touched.recipientName}
                placeholder="Who is this gift for?"
                required
              />
              
              <FormField
                name="recipientEmail"
                label="Recipient Email"
                type="email"
                value={giftCardData.recipientEmail}
                onChange={(value) => handleInputChange('recipientEmail', value)}
                error={errors.recipientEmail}
                touched={touched.recipientEmail}
                placeholder="recipient@email.com"
                required
              />
              
              <FormField
                name="senderName"
                label="Your Name"
                value={giftCardData.senderName}
                onChange={(value) => handleInputChange('senderName', value)}
                error={errors.senderName}
                touched={touched.senderName}
                placeholder="Your name"
                required
              />
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Personal Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={giftCardData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-gold-500"
                  placeholder="Add a personal touch..."
                  maxLength={200}
                />
                <p className="text-xs text-gray-500 text-right">
                  {giftCardData.message.length}/200
                </p>
              </div>
              
              <FormField
                name="deliveryDate"
                label="Delivery Date"
                type="date"
                value={giftCardData.deliveryDate}
                onChange={(value) => handleInputChange('deliveryDate', value)}
                error={errors.deliveryDate}
                touched={touched.deliveryDate}
                required
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Payment Details
              </h3>
              
              <div className="bg-gold-50 dark:bg-gold-900/20 rounded-xl p-6 border border-gold-200 dark:border-gold-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Gift Card Amount:</span>
                    <span className="font-bold">${giftCardData.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Processing Fee:</span>
                    <span>$2.50</span>
                  </div>
                  <div className="border-t border-gold-200 dark:border-gold-700 pt-2 mt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>${(giftCardData.amount + 2.50).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <FormField
                  name="cardNumber"
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  required
                  value=""
                  onChange={() => {}}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="expiry"
                    label="Expiry Date"
                    placeholder="MM/YY"
                    required
                    value=""
                    onChange={() => {}}
                  />
                  <FormField
                    name="cvv"
                    label="CVV"
                    placeholder="123"
                    required
                    value=""
                    onChange={() => {}}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-8 border-t border-gray-200 dark:border-gray-700">
            {step > 1 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                Previous
              </motion.button>
            )}
            
            <div className="flex-1" />
            
            {step < 3 ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(step + 1)}
                className="px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white rounded-xl font-semibold transition-all duration-300"
              >
                Continue
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePurchase}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
              >
                <CreditCard size={18} />
                <span>Purchase Gift Card</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};