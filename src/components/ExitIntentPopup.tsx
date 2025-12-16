import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { LeadCaptureForm } from './LeadCaptureForm';

export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (
        e.clientY <= 0 && // User's mouse leaves from the top
        !hasShown && // Popup hasn't been shown before
        !localStorage.getItem('exitIntentShown') // Not shown in this session
      ) {
        setIsVisible(true);
        setHasShown(true);
        localStorage.setItem('exitIntentShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 relative">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-500"
        >
          <X className="h-5 w-5" />
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Wait! Before you go...
        </h2>
        <p className="text-gray-600 mb-4">
          Get our free guide: "5 Proven Strategies to Improve Your Technical Hiring Process"
        </p>
        
        <LeadCaptureForm
          location="exit_intent"
          onSubmit={(data) => {
            // Handle form submission
            console.log('Exit intent form submitted:', data);
            setIsVisible(false);
          }}
        />
      </div>
    </div>
  );
}