import React from 'react';
import { Shield, Lock, Eye, UserCheck, Clock, HardDrive } from 'lucide-react';

export function Privacy() {
  const sections = [
    {
      title: 'Information We Collect',
      icon: Eye,
      content: `We collect information that you provide directly to us, including:
        • Account information (name, email, company details)
        • Usage data and interaction with our services
        • Technical data (IP address, browser type, device information)
        • Assessment and interview data`
    },
    {
      title: 'How We Use Your Information',
      icon: UserCheck,
      content: `Your information is used for:
        • Providing and improving our services
        • Communicating with you about our services
        • Analyzing usage patterns and trends
        • Ensuring platform security and preventing fraud`
    },
    {
      title: 'Data Retention',
      icon: Clock,
      content: `We retain your personal data for as long as necessary to:
        • Provide our services to you
        • Comply with legal obligations
        • Resolve disputes
        • Enforce our agreements`
    },
    {
      title: 'Data Storage and Security',
      icon: HardDrive,
      content: `We implement appropriate technical and organizational measures to:
        • Protect your personal information
        • Prevent unauthorized access
        • Ensure data integrity
        • Maintain data confidentiality`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <Shield className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600">
            At EasyHyre, we take your privacy seriously. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you use our platform.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {sections.map((section) => (
              <div key={section.title} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <section.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                </div>
                <p className="text-gray-600 whitespace-pre-line">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact Us</h2>
            <p className="text-gray-600">
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@easyhyre.com
              <br />
              Address: 123 Tech Street, San Francisco, CA 94105
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}