import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FloatingCTAProps {
  // Time in milliseconds before showing the CTA
  delay?: number;
  // Position of the CTA
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  // Custom theme colors
  theme?: 'default' | 'dark' | 'gradient';
  // Custom message
  message?: string;
  // Custom CTA text
  ctaText?: string;
}

const themes = {
  default: {
    bg: 'bg-white',
    text: 'text-gray-900',
    description: 'text-gray-600',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    border: 'border border-gray-200'
  },
  dark: {
    bg: 'bg-gray-900',
    text: 'text-white',
    description: 'text-gray-300',
    button: 'bg-indigo-500 hover:bg-indigo-400 text-white',
    border: 'border border-gray-700'
  },
  gradient: {
    bg: 'bg-gradient-to-r from-indigo-600 to-purple-600',
    text: 'text-white',
    description: 'text-gray-100',
    button: 'bg-white hover:bg-gray-100 text-indigo-600',
    border: 'border-0'
  }
};

const positions = {
  'bottom-right': 'bottom-4 right-4',
  'bottom-left': 'bottom-4 left-4',
  'top-right': 'top-4 right-4',
  'top-left': 'top-4 left-4'
};

export function FloatingCTA({
  delay = 30000, // Default 30 seconds
  position = 'bottom-right',
  theme = 'default',
  message = 'Ready to improve your hiring?',
  ctaText = 'Schedule Demo'
}: FloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if the CTA was dismissed in the last 24 hours
    const lastDismissed = localStorage.getItem('ctaDismissedAt');
    if (lastDismissed) {
      const dismissedTime = new Date(lastDismissed).getTime();
      const now = new Date().getTime();
      const hoursSinceDismissed = (now - dismissedTime) / (1000 * 60 * 60);
      if (hoursSinceDismissed < 24) {
        setIsDismissed(true);
        return;
      }
    }

    const timer = setTimeout(() => {
      if (!isDismissed) {
        setIsAnimating(true);
        setIsVisible(true);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, isDismissed]);

  const handleDismiss = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      setIsDismissed(true);
      localStorage.setItem('ctaDismissedAt', new Date().toISOString());
    }, 300); // Match the transition duration
  };

  if (!isVisible) return null;

  const currentTheme = themes[theme];
  const currentPosition = positions[position];

  return (
    <div 
      className={`fixed ${currentPosition} max-w-sm w-full ${currentTheme.bg} rounded-lg shadow-lg p-4 ${currentTheme.border} z-40 transition-all duration-300 transform ${
        isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <button
        onClick={handleDismiss}
        className={`absolute top-2 right-2 ${theme === 'default' ? 'text-gray-400 hover:text-gray-500' : 'text-gray-300 hover:text-white'}`}
        aria-label="Dismiss"
      >
        <X className="h-5 w-5" />
      </button>
      
      <h3 className={`text-lg font-semibold ${currentTheme.text} mb-2`}>
        {message}
      </h3>
      <p className={`text-sm mb-4 ${currentTheme.description}`}>
        Join hundreds of companies who've transformed their technical hiring process.
      </p>
      
      <div className="flex gap-3">
        <Link
          to="/demo"
          onClick={handleDismiss}
          className={`flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${currentTheme.button} transition-colors duration-200`}
        >
          {ctaText}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}