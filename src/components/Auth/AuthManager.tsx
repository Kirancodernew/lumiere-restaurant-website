import React, { useState, useEffect } from 'react';
import { ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthLanding } from './AuthLanding';
import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';

interface AuthManagerProps {
  onAuthSuccess: () => void;
}

export const AuthManager: React.FC<AuthManagerProps> = ({ onAuthSuccess }) => {
  const [currentView, setCurrentView] = useState<'landing' | 'signin' | 'signup'>('landing');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check if user is already authenticated and handle loading state
  useEffect(() => {
    const checkAuth = async () => {
      const authData = localStorage.getItem('lumiere_auth');
      if (authData) {
        const { isAuthenticated } = JSON.parse(authData);
        if (isAuthenticated) {
          // Small delay to show loading state
          setTimeout(() => {
            onAuthSuccess();
          }, 1000);
          return;
        }
      }
      
      // Show loading for a brief moment for better UX
      setTimeout(() => {
        setIsCheckingAuth(false);
      }, 1000);
    };

    checkAuth();
  }, [onAuthSuccess]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <ChefHat className="text-white" size={24} />
            </motion.div>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-2">
            Lumière
          </h2>
          <p className="text-slate-400">Preparing your culinary experience...</p>
        </motion.div>
      </div>
    );
  }

  const handleAuthModeChange = (mode: 'signin' | 'signup') => {
    setCurrentView(mode);
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  switch (currentView) {
    case 'signin':
      return (
        <SignInForm
          onBack={handleBackToLanding}
          onSwitchToSignUp={() => setCurrentView('signup')}
          onSuccess={onAuthSuccess}
        />
      );
    case 'signup':
      return (
        <SignUpForm
          onBack={handleBackToLanding}
          onSwitchToSignIn={() => setCurrentView('signin')}
          onSuccess={onAuthSuccess}
        />
      );
    default:
      return <AuthLanding onAuthModeChange={handleAuthModeChange} />;
  }
};