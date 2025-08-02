import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ArrowLeft } from 'lucide-react';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose }) => {
  const [currentView, setCurrentView] = useState<'signup' | 'login'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', { email, password, type: currentView });
  };

  const socialProviders = [
    { name: 'Google', icon: '🔍' },
    { name: 'Apple', icon: '🍎' },
    { name: 'Microsoft', icon: '🟦' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#0A0F29]/90 backdrop-blur-sm" />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-[#091D3B] border border-[#4BE4C2]/20 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:text-[#4BE4C2] transition-colors duration-300"
            >
              <X size={20} />
            </button>

            {/* Back Button (Login View) */}
            {currentView === 'login' && (
              <button
                onClick={() => setCurrentView('signup')}
                className="absolute top-4 left-4 p-2 hover:text-[#4BE4C2] transition-colors duration-300"
              >
                <ArrowLeft size={20} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, x: currentView === 'login' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: currentView === 'login' ? -20 : 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-light mb-2 tracking-wide">
                    {currentView === 'signup' ? 'Join LucidQuant' : 'Welcome Back'}
                  </h2>
                  <p className="text-[#FAFAF0]/60 text-sm">
                    {currentView === 'signup' 
                      ? 'Start discovering unconventional insights' 
                      : 'Continue your journey'
                    }
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="email"
                      placeholder="Enter your email to begin"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border border-[#4BE4C2]/30 rounded-lg px-4 py-3 focus:border-[#4BE4C2] focus:outline-none transition-colors duration-300 placeholder-[#FAFAF0]/40"
                      autoFocus
                    />
                  </div>

                  {currentView === 'login' && (
                    <div>
                      <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent border border-[#4BE4C2]/30 rounded-lg px-4 py-3 focus:border-[#4BE4C2] focus:outline-none transition-colors duration-300 placeholder-[#FAFAF0]/40"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#4BE4C2]/10 hover:bg-[#4BE4C2]/20 border border-[#4BE4C2]/50 hover:border-[#4BE4C2] text-[#4BE4C2] rounded-lg py-3 transition-all duration-300 font-light tracking-wide"
                  >
                    {currentView === 'signup' ? 'Sign Up' : 'Log In'}
                  </button>
                </form>

                {currentView === 'signup' && (
                  <>
                    <div className="relative flex items-center justify-center">
                      <div className="border-t border-[#4BE4C2]/20 w-full"></div>
                      <span className="bg-[#091D3B] px-4 text-[#FAFAF0]/40 text-sm">or</span>
                      <div className="border-t border-[#4BE4C2]/20 w-full"></div>
                    </div>

                    <div className="space-y-3">
                      {socialProviders.map((provider) => (
                        <button
                          key={provider.name}
                          className="w-full border border-[#4BE4C2]/20 hover:border-[#4BE4C2]/40 rounded-lg py-3 transition-all duration-300 flex items-center justify-center space-x-3 group"
                        >
                          <span className="text-lg">{provider.icon}</span>
                          <span className="font-light text-sm group-hover:text-[#4BE4C2] transition-colors duration-300">
                            Continue with {provider.name}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="text-center">
                      <p className="text-[#FAFAF0]/60 text-sm">
                        Already have an account?{' '}
                        <button
                          onClick={() => setCurrentView('login')}
                          className="text-[#4BE4C2] hover:underline transition-all duration-300"
                        >
                          Log in →
                        </button>
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SignUpModal;