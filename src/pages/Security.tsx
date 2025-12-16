import React from 'react';
import { Shield, Lock, Server, Key, UserCheck, AlertTriangle } from 'lucide-react';

export function Security() {
  const securityMeasures = [
    {
      icon: Lock,
      title: 'Data Encryption',
      description: 'All data is encrypted in transit and at rest using industry-standard encryption protocols.'
    },
    {
      icon: Server,
      title: 'Secure Infrastructure',
      description: 'Our infrastructure is hosted on secure cloud providers with multiple layers of security controls.'
    },
    {
      icon: Key,
      title: 'Access Control',
      description: 'Strict access controls and authentication mechanisms protect your data from unauthorized access.'
    },
    {
      icon: UserCheck,
      title: 'Regular Audits',
      description: 'We conduct regular security audits and penetration testing to ensure platform security.'
    }
  ];

  const complianceStandards = [
    'SOC 2 Type II Certified',
    'GDPR Compliant',
    'ISO 27001 Certified',
    'CCPA Compliant'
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
              Security at EasyHyre
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Your security is our top priority. Learn about our comprehensive security measures.
            </p>
          </div>
        </div>
      </div>

      {/* Security Measures Grid */}
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {securityMeasures.map((measure) => (
            <div key={measure.title} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <measure.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">{measure.title}</h2>
              </div>
              <p className="text-gray-600">{measure.description}</p>
            </div>
          ))}
        </div>

        {/* Compliance Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Compliance & Certifications</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {complianceStandards.map((standard) => (
              <div key={standard} className="bg-gray-50 rounded-lg p-3 text-center">
                <Shield className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                <span className="text-gray-900 font-medium">{standard}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Reporting Section */}
        <div className="mt-8 bg-amber-50 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4 mb-4">
            <AlertTriangle className="h-8 w-8 text-amber-600" />
            <h2 className="text-2xl font-bold text-gray-900">Security Vulnerability Reporting</h2>
          </div>
          <p className="text-gray-700 mb-4">
            We take security vulnerabilities seriously. If you believe you've found a security issue,
            please report it to our security team immediately.
          </p>
          <div className="bg-white rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">How to Report</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Email: security@easyhyre.com</li>
              <li>Include detailed steps to reproduce the vulnerability</li>
              <li>Provide any relevant screenshots or proof of concept</li>
              <li>We'll respond within 24 hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}