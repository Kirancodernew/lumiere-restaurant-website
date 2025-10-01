import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat,
  Award,
  Star,
  Users,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
  Crown,
  Heart,
  TrendingUp,
  Quote,
  Camera,
  Calendar,
  Shield,
  Zap,
  Globe,
  Eye,
  CheckCircle,
  Timer,
  Flame,
  Coffee,
  Wine,
  Utensils,
  Gift,
  Diamond,
  Scissors,
  Palette
} from 'lucide-react';
import { useStore } from '../../store/useStore';

interface AuthLandingProps {
  onAuthModeChange: (mode: 'signin' | 'signup') => void;
}

export const AuthLanding: React.FC<AuthLandingProps> = ({ onAuthModeChange }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentFeature, setCurrentFeature] = useState(0);
  
  const heroSlides = [
    {
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
      title: "Culinary Artistry",
      subtitle: "Where Every Dish Tells a Story",
      accent: "MICHELIN RECOMMENDED"
    },
    {
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg",
      title: "Gastronomic Excellence",
      subtitle: "Award-Winning Innovation",
      accent: "JAMES BEARD NOMINEE"
    },
    {
      image: "https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg",
      title: "Intimate Luxury",
      subtitle: "Unforgettable Moments",
      accent: "EXCLUSIVE EXPERIENCE"
    }
  ];

  const testimonials = [
    {
      quote: "The most extraordinary dining experience of my life. Every detail was absolute perfection.",
      author: "James Mitchell",
      role: "Food Critic, NY Times",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
      rating: 5,
      publication: "New York Times"
    },
    {
      quote: "Lumière redefined what fine dining means to me. Absolutely phenomenal culinary artistry.",
      author: "Sarah Chen",
      role: "Michelin Guide Inspector",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      rating: 5,
      publication: "Michelin Guide"
    },
    {
      quote: "An unforgettable culinary journey that exceeded every expectation. Pure magic.",
      author: "David Rodriguez",
      role: "Celebrity Chef",
      avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg",
      rating: 5,
      publication: "Food & Wine"
    }
  ];

  const exclusiveFeatures = [
    {
      icon: Crown,
      title: "VIP Priority Access",
      description: "Skip the 3-month waitlist with instant reservations",
      benefit: "Save 90+ days",
      gradient: "from-amber-400 via-amber-500 to-amber-600",
      pattern: "✨"
    },
    {
      icon: Diamond,
      title: "Chef's Table Exclusive",
      description: "Private dining with our Michelin-starred chef",
      benefit: "Members only",
      gradient: "from-purple-400 via-purple-500 to-purple-600",
      pattern: "👑"
    },
    {
      icon: Palette,
      title: "Personalized Experiences",
      description: "Custom menus tailored to your preferences",
      benefit: "Unique to you",
      gradient: "from-rose-400 via-rose-500 to-rose-600",
      pattern: "🎨"
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description: "Access to our sister restaurants worldwide",
      benefit: "5 countries",
      gradient: "from-emerald-400 via-emerald-500 to-emerald-600",
      pattern: "🌍"
    }
  ];

  const socialProof = [
    { metric: "98%", label: "Guest Satisfaction", icon: Heart, color: "text-rose-400" },
    { metric: "2.3M", label: "Social Followers", icon: Users, color: "text-blue-400" },
    { metric: "#1", label: "NYC Fine Dining", icon: TrendingUp, color: "text-emerald-400" },
    { metric: "15+", label: "Industry Awards", icon: Award, color: "text-amber-400" }
  ];

  const magazineFeatures = [
    {
      title: "The Art of Flavor",
      subtitle: "Behind the scenes with our culinary team",
      image: "https://images.pexels.com/photos/2834914/pexels-photo-2834914.jpeg",
      category: "CHEF SPOTLIGHT",
      readTime: "5 min read"
    },
    {
      title: "Wine & Dine",
      subtitle: "Perfect pairings for every palate",
      image: "https://images.pexels.com/photos/1850270/pexels-photo-1850270.jpeg",
      category: "SOMMELIER'S CHOICE",
      readTime: "3 min read"
    },
    {
      title: "Seasonal Harvest",
      subtitle: "Farm-to-table excellence",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
      category: "INGREDIENTS",
      readTime: "4 min read"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % magazineFeatures.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30 relative overflow-hidden">
      
      {/* Magazine Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-30 bg-white/98 backdrop-blur-xl border-b border-amber-200/30 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            
            {/* Magazine Logo & Branding */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-8"
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <ChefHat className="text-white relative z-10" size={20} />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center shadow-md border border-white">
                  <Star size={10} className="text-white fill-current" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent tracking-tight">
                  Lumière
                </h1>
                <div className="flex items-center space-x-3">
                  <p className="text-xs text-gray-700 font-semibold tracking-[0.15em] uppercase">Culinary Excellence</p>
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <p className="text-xs text-amber-600 font-bold tracking-wide">EST. 2009</p>
                </div>
              </div>
            </motion.div>

            {/* Magazine Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {['CUISINE', 'CHEFS', 'EVENTS', 'REVIEWS'].map((item) => (
                <motion.a
                  key={item}
                  whileHover={{ y: -2 }}
                  className="text-gray-800 hover:text-amber-600 font-medium tracking-[0.1em] text-sm transition-all duration-300 relative group"
                >
                  {item}
                  <div className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-500 rounded-full"></div>
                </motion.a>
              ))}
            </nav>

            {/* Header Actions */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAuthModeChange('signin')}
                className="hidden sm:flex items-center space-x-2 px-6 py-3 border-2 border-amber-400 text-amber-600 rounded-xl font-medium hover:bg-amber-50 hover:shadow-md transition-all duration-300"
              >
                <Shield size={16} />
                <span>Member Login</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(245, 158, 11, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAuthModeChange('signup')}
                className="relative bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg overflow-hidden"
              >
                <span className="relative z-10">Join Elite</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Magazine Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        
        {/* Magazine Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 border border-amber-200 rounded-xl px-6 py-2 mb-8 shadow-md">
            <Award className="text-amber-600" size={16} />
            <span className="text-amber-800 font-semibold tracking-[0.15em] text-sm">EXCLUSIVE CULINARY EXPERIENCE</span>
            <Sparkles className="text-amber-600" size={16} />
          </div>

          <h1 className="text-5xl lg:text-6xl font-light text-gray-900 leading-tight mb-8">
            <span className="block font-light text-gray-500 text-3xl lg:text-4xl mb-2">The</span>
            <span className="block bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent font-bold tracking-tight text-4xl lg:text-5xl">
              Culinary
            </span>
            <span className="block text-gray-800 font-light text-3xl lg:text-4xl mt-2">Experience</span>
          </h1>

          <div className="flex items-center justify-center space-x-6 mb-8">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full" />
            <div className="w-4 h-4 bg-amber-500 rounded-full shadow-lg" />
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full" />
          </div>

          <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed font-light max-w-4xl mx-auto">
            Join an <span className="text-amber-600 font-semibold italic relative">
              exclusive community
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-amber-300/50 rounded-full"></div>
            </span> of culinary connoisseurs 
            and unlock access to the world's most <span className="text-amber-600 font-semibold">coveted dining experiences</span>.
          </p>
        </motion.div>

        {/* Magazine Layout Grid */}
        <div className="grid grid-cols-12 gap-8 mb-20">
          
          {/* Main Feature Story - 8 columns */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="col-span-12 lg:col-span-8"
          >
            {/* Hero Magazine Cover */}
            <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-xl mb-12 group border-2 border-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ scale: 1.2, opacity: 0, rotateY: 15 }}
                  animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                  exit={{ scale: 0.8, opacity: 0, rotateY: -15 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Magazine Cover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-transparent to-purple-500/20" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40" />
                  
                  {/* Magazine Cover Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-8 lg:p-12">
                    
                    {/* Top Badge */}
                    <motion.div
                      initial={{ y: -30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="self-start"
                    >
                      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-xl text-sm font-bold tracking-[0.1em] shadow-lg border border-amber-400/50">
                        {heroSlides[currentSlide].accent}
                      </div>
                    </motion.div>

                    {/* Main Cover Text */}
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="text-center"
                    >
                      <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight tracking-tight">
                        {heroSlides[currentSlide].title}
                      </h2>
                      <div className="w-16 h-0.5 bg-amber-400 mx-auto mb-4 rounded-full"></div>
                      <p className="text-xl lg:text-2xl text-amber-200 font-light italic tracking-wide">
                        {heroSlides[currentSlide].subtitle}
                      </p>
                    </motion.div>

                    {/* Bottom Info */}
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1.2 }}
                      className="flex items-center justify-between bg-black/30 backdrop-blur-md rounded-xl p-4 border border-white/20"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center">
                          <Camera size={16} className="text-amber-400" />
                        </div>
                        <div>
                          <span className="text-white font-semibold block">Featured in Vogue</span>
                          <span className="text-amber-200 text-sm">December 2024 Issue</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} className="text-amber-400 fill-current" />
                          ))}
                        </div>
                        <span className="text-white ml-2 font-bold">5.0</span>
                        <span className="text-amber-200 text-sm">(2.3k reviews)</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Artistic Slide Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
                {heroSlides.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    whileHover={{ scale: 1.2 }}
                    className={`relative w-3 h-3 rounded-full transition-all duration-500 ${
                      index === currentSlide 
                        ? 'bg-amber-400 shadow-lg border border-white' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                  >
                    {index === currentSlide && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 bg-amber-400 rounded-full animate-ping opacity-75"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Magazine Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {magazineFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.03 }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 overflow-hidden"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1 rounded-lg text-xs font-bold tracking-wide shadow-md">
                      {feature.category}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-medium">
                      {feature.readTime}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.subtitle}
                    </p>
                    <div className="mt-3 w-8 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full group-hover:w-16 transition-all duration-300"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Magazine Sidebar - 4 columns */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-12 lg:col-span-4 space-y-8"
          >
            
            {/* Exclusive Membership Card */}
            <div className="relative bg-gradient-to-br from-amber-50 via-white to-amber-50 rounded-2xl p-6 border-2 border-amber-200 shadow-lg overflow-hidden">
              
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                <div className="text-4xl text-amber-500 transform rotate-12">✨</div>
              </div>
              <div className="absolute bottom-0 left-0 w-16 h-16 opacity-5">
                <div className="text-3xl text-amber-500 transform -rotate-12">👑</div>
              </div>
              
              <div className="relative z-10">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                    <Crown size={24} className="text-white relative z-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">Elite Access</h3>
                  <p className="text-amber-700 font-semibold">Limited Founding Members</p>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mx-auto mt-3"></div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {[
                    'Priority reservations',
                    'Chef\'s table access',
                    'Exclusive events',
                    'Personalized service',
                    'Global recognition'
                  ].map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-amber-100/50 transition-colors duration-300"
                    >
                      <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                        <CheckCircle size={12} className="text-emerald-600" />
                      </div>
                      <span className="text-gray-800 font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 15px 35px rgba(245, 158, 11, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onAuthModeChange('signup')}
                  className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 text-white py-4 rounded-xl font-bold transition-all duration-300 shadow-lg relative overflow-hidden group"
                >
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="relative z-10 tracking-wide">Claim Your Spot</span>
                </motion.button>
              </div>
            </div>

            {/* Featured Quote */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mr-3">
                  <Quote className="text-amber-600" size={18} />
                </div>
                <h4 className="text-xl font-bold text-gray-900">Critics' Choice</h4>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 0.9 }}
                  transition={{ duration: 1 }}
                  className="text-center"
                >
                  <div className="relative mb-6">
                    <div className="absolute -top-2 -left-2 text-2xl text-amber-300 opacity-50">"</div>
                    <p className="text-gray-800 leading-relaxed italic font-light px-4">
                      {testimonials[currentTestimonial].quote}
                    </p>
                    <div className="absolute -bottom-2 -right-2 text-2xl text-amber-300 opacity-50">"</div>
                  </div>
                  <div className="flex items-center justify-center space-x-4">
                    <div className="relative">
                      <img
                        src={testimonials[currentTestimonial].avatar}
                        alt={testimonials[currentTestimonial].author}
                        className="w-12 h-12 rounded-xl object-cover shadow-lg border-2 border-amber-400"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border border-white">
                        <CheckCircle size={10} className="text-white" />
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-gray-900 font-bold mb-1">
                        {testimonials[currentTestimonial].author}
                      </p>
                      <p className="text-amber-600 font-medium text-sm mb-1">
                        {testimonials[currentTestimonial].role}
                      </p>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className="text-amber-400 fill-current" />
                          ))}
                        </div>
                        <span className="text-amber-600 font-medium text-xs">{testimonials[currentTestimonial].publication}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Social Proof Statistics */}
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-6 border border-gray-200 shadow-lg">
              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">By the Numbers</h4>
                <div className="w-12 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mx-auto"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {socialProof.map(({ metric, label, icon: Icon, color }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    whileHover={{ scale: 1.08, y: -8 }}
                    className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md">
                      <Icon className={`${color}`} size={18} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{metric}</div>
                    <div className="text-xs text-gray-600 font-medium uppercase tracking-[0.1em]">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Awards Showcase */}
            <div className="bg-gradient-to-br from-amber-50 via-white to-amber-50 rounded-2xl p-6 border border-amber-200 shadow-lg">
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Award className="text-white" size={20} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Recent Accolades</h4>
                <div className="w-12 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mx-auto"></div>
              </div>
              <div className="space-y-4">
                {[
                  { award: "Michelin Recommended", year: "2024", icon: "🌟", description: "Outstanding cuisine" },
                  { award: "Best Fine Dining NYC", year: "2024", icon: "🏆", description: "Zagat Survey" },
                  { award: "James Beard Nominee", year: "2023", icon: "🥇", description: "Outstanding Chef" }
                ].map((award, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    whileHover={{ x: 8, scale: 1.02 }}
                    className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-amber-100"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center text-xl shadow-md">
                      {award.icon}
                    </div>
                    <div className="flex-1">
                      <h5 className="text-gray-900 font-bold mb-1">{award.award}</h5>
                      <p className="text-amber-600 text-sm font-medium">{award.description}</p>
                    </div>
                    <div className="text-amber-600 font-bold text-lg">{award.year}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Exclusive Benefits Magazine Spread */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mb-32"
        >
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 border-2 border-amber-200 rounded-2xl px-8 py-4 mb-8">
              <Sparkles className="text-amber-600" size={24} />
              <span className="text-amber-800 font-bold tracking-[0.15em] text-lg">MEMBER EXCLUSIVE</span>
              <Sparkles className="text-amber-600" size={24} />
            </div>
            <h2 className="text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              <span className="text-amber-600">Exclusive</span> Member Benefits
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mx-auto mb-8"></div>
            <p className="text-3xl text-gray-700 max-w-5xl mx-auto font-light leading-relaxed">
              Unlock premium experiences reserved for our most <span className="text-amber-600 font-semibold italic">valued guests</span>
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {exclusiveFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 1.4 + index * 0.2 }}
                whileHover={{ y: -15, scale: 1.03, rotateY: 5 }}
                className="group relative bg-white rounded-[2rem] p-12 shadow-2xl hover:shadow-3xl transition-all duration-700 border-2 border-gray-100 hover:border-amber-200 overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 text-8xl opacity-5 transform rotate-12">
                  {feature.pattern}
                </div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-100/30 to-transparent rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start space-x-8">
                    <div className={`w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl flex-shrink-0 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                      <feature.icon className="text-white relative z-10" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-gray-900 mb-6 group-hover:text-amber-600 transition-colors leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-gray-700 text-xl leading-relaxed mb-8">
                        {feature.description}
                      </p>
                      <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 px-6 py-3 rounded-2xl text-base font-bold border-2 border-amber-200 shadow-lg">
                        <CheckCircle size={18} />
                        <span>{feature.benefit}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Magazine-Style Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="text-center mb-16"
        >
          <div className="relative bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-2xl p-12 shadow-2xl overflow-hidden border-2 border-amber-400/50">
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-15">
              <div className="absolute top-6 left-6 text-5xl text-white transform -rotate-12">✨</div>
              <div className="absolute bottom-6 right-6 text-4xl text-white transform rotate-12">👑</div>
              <div className="absolute top-1/2 left-1/4 text-3xl text-white transform -rotate-45">🌟</div>
              <div className="absolute top-1/4 right-1/4 text-2xl text-white transform rotate-45">💎</div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10"></div>

            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight tracking-tight">
                Ready to Join the Elite?
              </h3>
              <div className="w-20 h-0.5 bg-white/50 mx-auto mb-6 rounded-full"></div>
              <p className="text-lg text-amber-100 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
                Don't miss your chance to be part of NYC's most exclusive dining community. 
                Experience <span className="font-semibold text-white">culinary artistry</span> like never before.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
                <motion.button
                  whileHover={{ scale: 1.08, y: -5, boxShadow: "0 30px 60px rgba(0, 0, 0, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onAuthModeChange('signup')}
                  className="group relative overflow-hidden bg-white hover:bg-gray-50 text-amber-600 px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl flex items-center justify-center space-x-3"
                >
                  <Crown size={20} className="relative" />
                  <span className="relative tracking-wide">Secure Your Membership</span>
                  <ArrowRight size={18} className="relative group-hover:translate-x-2 transition-transform duration-300" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.08, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onAuthModeChange('signin')}
                  className="border-2 border-white/80 text-white hover:bg-white/20 backdrop-blur-sm px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center space-x-3"
                >
                  <Shield size={18} />
                  <span className="tracking-wide">Member Login</span>
                </motion.button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-8 text-amber-100">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle size={12} />
                  </div>
                  <span className="font-medium">No commitment required</span>
                </div>
                <div className="hidden sm:block w-2 h-2 bg-amber-300 rounded-full"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <Zap size={12} />
                  </div>
                  <span className="font-medium">Instant access</span>
                </div>
                <div className="hidden sm:block w-2 h-2 bg-amber-300 rounded-full"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart size={12} />
                  </div>
                  <span className="font-medium">Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Magazine Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="relative z-10 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-t border-amber-200/50 py-8"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-12 text-gray-700">
              <span className="font-bold">As featured in:</span>
              <div className="flex items-center space-x-8">
                {['Vogue', 'NY Times', 'Food & Wine', 'Bon Appétit'].map((publication) => (
                  <motion.span
                    key={publication}
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="font-bold hover:text-amber-600 transition-all duration-300 cursor-pointer tracking-wide"
                  >
                    {publication}
                  </motion.span>
                ))}
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-gray-700">
              <span className="font-bold">Trusted by 50,000+ food lovers</span>
              <div className="flex items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-current" />
                ))}
                <span className="text-amber-600 font-bold ml-2">5.0</span>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-20 w-24 h-24 bg-gradient-to-br from-amber-200/20 to-amber-400/20 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-32 left-20 w-32 h-32 bg-gradient-to-br from-purple-200/15 to-pink-400/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-8 w-20 h-20 bg-gradient-to-br from-emerald-200/20 to-emerald-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
    </div>
  );
};