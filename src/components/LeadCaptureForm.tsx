import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { usePostHog } from 'posthog-js/react';

interface LeadCaptureFormProps {
  location: string;
  onSubmit: (data: FormData) => void;
}

export function LeadCaptureForm({ location, onSubmit }: LeadCaptureFormProps) {
  const posthog = usePostHog();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('email', email);
    formData.append('location', location);
    formData.append('timestamp', new Date().toISOString());
    
    // Track email subscription event with PostHog
    posthog?.capture('email_subscription_submitted', {
      email,
      location,
      source: 'lead_capture_form',
      form_type: 'email_subscription',
      timestamp: new Date().toISOString(),
    });
    
    onSubmit(formData);
    setSubmitted(true);
    setEmail('');
  };

  if (submitted) {
    return (
      <div className="text-center p-4 bg-green-50 rounded-lg">
        <p className="text-green-800 font-medium">Thanks for subscribing!</p>
        <p className="text-green-600 text-sm">We'll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-grow">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your work email"
            required
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Send className="h-4 w-4 mr-2" />
          Subscribe
        </button>
      </div>
      <p className="text-xs text-gray-500">
        By subscribing, you agree to our Terms of Service and Privacy Policy
      </p>
    </form>
  );
}