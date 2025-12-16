import React from 'react';
import { Check, X, AlertCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SchemaOrg } from '../components/SchemaOrg';

const features = {
  basic: [
    'Code Assessment Platform',
    'Multiple Programming Languages',
    'Custom Test Cases',
    'Real-time Code Execution',
    'Automated Scoring'
  ],
  advanced: [
    'AI-Powered Plagiarism Detection',
    'Advanced Analytics Dashboard',
    'Custom Branding',
    'API Access',
    'White-labeling'
  ],
  security: [
    'SOC 2 Type II Compliance',
    'GDPR Compliance',
    'End-to-end Encryption',
    'Role-based Access Control',
    'Audit Logs'
  ],
  collaboration: [
    'Team Collaboration',
    'Interview Scheduling',
    'Video Interviews',
    'Shared Question Bank',
    'Candidate Feedback System'
  ],
  integration: [
    'ATS Integration',
    'Single Sign-On (SSO)',
    'Slack Integration',
    'GitHub Integration',
    'Custom Webhooks'
  ]
};

const competitors = [
  {
    name: 'EasyHyre',
    description: 'Comprehensive technical assessment platform with advanced anti-cheating measures',
    pricing: 'Starting at $199/mo',
    features: {
      basic: [true, true, true, true, true],
      advanced: [true, true, true, true, true],
      security: [true, true, true, true, true],
      collaboration: [true, true, true, true, true],
      integration: [true, true, true, true, true]
    },
    highlight: true
  },
  {
    name: 'CoderByte',
    description: 'Code assessment and interview platform',
    pricing: 'Starting at $249/mo',
    features: {
      basic: [true, true, true, true, true],
      advanced: [true, false, true, false, false],
      security: [true, true, true, false, true],
      collaboration: [true, true, false, true, true],
      integration: [true, false, true, true, false]
    }
  },
  {
    name: 'iMocha',
    description: 'AI-powered skills assessment platform',
    pricing: 'Contact for pricing',
    features: {
      basic: [true, true, true, true, true],
      advanced: [true, true, false, true, false],
      security: [true, true, true, true, false],
      collaboration: [true, true, true, false, true],
      integration: [true, true, false, true, false]
    }
  },
  {
    name: 'TestGorilla',
    description: 'Pre-employment testing platform',
    pricing: 'Starting at $179/mo',
    features: {
      basic: [true, false, true, true, true],
      advanced: [false, true, true, false, false],
      security: [true, true, false, true, true],
      collaboration: [true, true, false, true, true],
      integration: [true, false, true, false, false]
    }
  },
  {
    name: 'WECP',
    description: 'Technical screening and interview platform',
    pricing: 'Contact for pricing',
    features: {
      basic: [true, true, true, true, true],
      advanced: [false, true, true, false, false],
      security: [true, true, true, false, false],
      collaboration: [true, false, true, true, false],
      integration: [true, false, false, true, false]
    }
  },
  {
    name: 'HackerRank',
    description: 'Developer skills assessment platform',
    pricing: 'Starting at $249/mo',
    features: {
      basic: [true, true, true, true, true],
      advanced: [true, true, true, true, false],
      security: [true, true, true, true, true],
      collaboration: [true, true, false, true, true],
      integration: [true, true, true, true, false]
    }
  }
];

export function Comparison() {
  return (
    <>
      <SEO 
        title="Platform Comparison - EasyHyre vs Competitors"
        description="Compare EasyHyre with other technical assessment platforms. See how we stack up against CoderByte, iMocha, TestGorilla, WECP, and HackerRank."
        canonical="https://easyhyre.com/comparison"
      />
      <SchemaOrg
        type="WebSite"
        url="https://easyhyre.com/comparison"
        title="EasyHyre Platform Comparison"
        description="Compare technical assessment platforms"
      />
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="bg-white border-b">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                Compare EasyHyre
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                See how EasyHyre stacks up against other technical assessment platforms
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full align-middle">
              <div className="overflow-hidden shadow-sm ring-1 ring-black ring-opacity-5 rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                        Platform
                      </th>
                      {competitors.map(competitor => (
                        <th
                          key={competitor.name}
                          scope="col"
                          className={`px-3 py-3.5 text-center text-sm font-semibold ${
                            competitor.highlight ? 'bg-indigo-50 text-indigo-900' : 'text-gray-900'
                          }`}
                        >
                          <div className="min-w-[160px]">
                            {competitor.name}
                            {competitor.highlight && (
                              <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800 ml-2">
                                Recommended
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-normal mt-1 text-gray-500">
                            {competitor.pricing}
                          </p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {/* Basic Features */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Basic Features
                      </th>
                    </tr>
                    {features.basic.map((feature, index) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map(competitor => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? 'bg-indigo-50' : ''
                            }`}
                          >
                            {competitor.features.basic[index] ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Advanced Features */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Advanced Features
                      </th>
                    </tr>
                    {features.advanced.map((feature, index) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map(competitor => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? 'bg-indigo-50' : ''
                            }`}
                          >
                            {competitor.features.advanced[index] ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Security Features */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Security & Compliance
                      </th>
                    </tr>
                    {features.security.map((feature, index) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map(competitor => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? 'bg-indigo-50' : ''
                            }`}
                          >
                            {competitor.features.security[index] ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Collaboration Features */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Collaboration Tools
                      </th>
                    </tr>
                    {features.collaboration.map((feature, index) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map(competitor => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? 'bg-indigo-50' : ''
                            }`}
                          >
                            {competitor.features.collaboration[index] ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Integration Features */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Integrations
                      </th>
                    </tr>
                    {features.integration.map((feature, index) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map(competitor => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? 'bg-indigo-50' : ''
                            }`}
                          >
                            {competitor.features.integration[index] ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 flex items-start gap-2 text-sm text-gray-500">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p>
              This comparison is based on publicly available information and may not reflect the most recent updates to each platform. Features and pricing are subject to change. Please contact each provider for the most up-to-date information.
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to experience the EasyHyre difference?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/demo"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Schedule a Demo
              </a>
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}