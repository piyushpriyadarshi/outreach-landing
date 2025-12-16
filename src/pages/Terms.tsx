import React from 'react';
import { Scale, FileText, AlertCircle, Shield } from 'lucide-react';

export function Terms() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: `By accessing and using EasyHyre's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.`
    },
    {
      title: '2. Use License',
      content: `We grant you a limited, non-exclusive, non-transferable license to access and use our services for your internal business purposes, subject to these terms and conditions.`
    },
    {
      title: '3. Service Modifications',
      content: `We reserve the right to modify, suspend, or discontinue any part of our services at any time. We will provide notice of significant changes when possible.`
    },
    {
      title: '4. User Obligations',
      content: `You agree to:
        • Provide accurate information
        • Maintain the security of your account
        • Not share account credentials
        • Use the services in compliance with all applicable laws`
    },
    {
      title: '5. Intellectual Property',
      content: `All content, features, and functionality of our services are owned by EasyHyre and are protected by international copyright, trademark, and other intellectual property laws.`
    },
    {
      title: '6. Limitation of Liability',
      content: `To the maximum extent permitted by law, EasyHyre shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <Scale className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-semibold text-amber-900 m-0">Important Notice</h2>
            </div>
            <p className="text-amber-800 m-0">
              Please read these Terms of Service carefully before using EasyHyre's platform. These terms
              affect your legal rights and obligations.
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
              <p className="text-gray-600 whitespace-pre-line">{section.content}</p>
            </div>
          ))}

          <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-4 mb-4">
              <Shield className="h-8 w-8 text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-900 m-0">Questions or Concerns?</h2>
            </div>
            <p className="text-gray-600 mb-3">
              If you have any questions about these Terms of Service, please contact our legal team:
            </p>
            <ul className="list-none p-0 m-0">
              <li className="text-gray-600">Email: legal@easyhyre.com</li>
              <li className="text-gray-600">Phone: (555) 123-4567</li>
              <li className="text-gray-600">Address: 123 Tech Street, San Francisco, CA 94105</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}