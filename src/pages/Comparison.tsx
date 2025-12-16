import React from "react";
import { Check, X, AlertCircle } from "lucide-react";
import { SEO } from "../components/SEO";
import { SchemaOrg } from "../components/SchemaOrg";

const competitors = [
  {
    name: "EasyHyre",
    description:
      "Comprehensive technical assessment platform with advanced anti-cheating measures",
    products: ["Assessments", "Interviews", "Upskilling"],
    questionTypes: [
      "Coding",
      "Spreadsheets",
      "Personality",
      "Video response",
      "Jupyter",
      "Multiple choice",
      "Text response",
      "File upload",
      "Whiteboard",
    ],
    cheatingDetection: [
      "Plagiarism",
      "Copy/paste",
      "Leaving tab",
      "AI usage",
      "Webcam proctor",
      "Face detection",
      "Google Search",
      "Location detection",
      "Suspicious activity",
      "Identity verification",
      "Screen res detection",
      "Watermarking",
      "Multiple windows",
    ],
    pricing: [
      "14-day free trial",
      "$199/mo for 10 candidates",
      "$20 per candidate thereafter",
    ],
    highlight: true,
  },
  {
    name: "HackerRank",
    description: "AI-powered skills assessment platform",
    products: ["Assessments", "Interviews", "Upskilling"],
    questionTypes: [
      "Coding",
      "Jupyter",
      "Multiple choice",
      "Text response",
      "File upload",
      "Whiteboard",
    ],
    cheatingDetection: [
      "Plagiarism",
      "Copy/paste",
      "Leaving tab",
      "AI usage",
      "Webcam proctor",
      "Face detection",
      "Watermarking",
      "Multiple windows",
    ],
    pricing: [
      "14-day free trial",
      "$199/month for unlimited candidates",
      "$20 per candidate option",
    ],
  },
  {
    name: "CoderByte",
    description: "Code assessment and interview platform",
    products: ["Assessments", "Interviews", "Upskilling"],
    questionTypes: [
      "Coding",
      "Multiple choice",
      "Text response",
      "Video response",
      "File upload",
      "Whiteboard",
      "Spreadsheets",
      "Jupyter",
      "Personality",
    ],
    cheatingDetection: [
      "Plagiarism",
      "Copy/paste",
      "Webcam proctor",
      "Face detection",
      "Identity verification",
      "AI usage",
      "Google Search",
      "Location detection",
      "Suspicious activity",
      "Leaving tab",
    ],
    pricing: [
      "14-day free trial",
      "$199/month for unlimited candidates",
      "$10 per candidate option",
    ],
  },
  {
    name: "Codility",
    description: "Developer skills assessment platform",
    products: ["Assessments", "Interviews"],
    questionTypes: ["Coding", "Multiple choice", "Text response"],
    cheatingDetection: ["Plagiarism", "Copy/paste"],
    pricing: ["7-day free trial", "$500/mo for 25 candidate"],
  },
  {
    name: "CodeSignal",
    description: "Technical screening and interview platform",
    products: ["Assessments", "Interviews", "Upskilling"],
    questionTypes: ["Coding", "Multiple choice", "Text response"],
    cheatingDetection: ["Plagiarism", "Copy/paste"],
    pricing: [
      `Not public, but expect to pay
      $10,000+/year`,
    ],
  },
  {
    name: "TestGorilla",
    description: "Pre-employment testing platform",
    products: ["Assessments"],
    questionTypes: [
      "Coding",
      "Personality",
      "Multiple choice",
      "Text response",
      "Video response",
      "File upload",
    ],
    cheatingDetection: [
      "Screen res detection",
      "Face detection",
      "Location detection",
    ],
    pricing: [
      "Free for 5 candidates per month",
      "$900/yr for unlimited candidates for employers with < 15 employees",
    ],
  },
  {
    name: "CoderPad",
    description: "Pre-employment testing platform",
    products: ["Assessments", "Interviews", "Upskilling"],
    questionTypes: [
      "Coding",
      "Multiple choice",
      "Text response",
      "Jyputer",
      "Spreadsheets",
    ],
    cheatingDetection: [
      "Plagiarism",
      "Copy/paste",
      "Leaving tab",
      "Webcam proctor",
      "Face detection",
      "Location detection",
    ],
    pricing: ["Free for 2 candidates per month", "$100/month for 5 candidates"],
  },
];

const featureCategories = [
  {
    name: "Products",
    key: "products",
    features: ["Assessments", "Interviews", "Upskilling"],
  },
  {
    name: "Question Types",
    key: "questionTypes",
    features: [
      "Coding",
      "Jupyter",
      "Multiple choice",
      "Text response",
      "File upload",
      "Whiteboard",
      "Spreadsheets",
      "Personality",
      "Video response",
    ],
  },
  {
    name: "Cheating Detection",
    key: "cheatingDetection",
    features: [
      "Plagiarism",
      "Copy/paste",
      "Leaving tab",
      "AI usage",
      "Webcam proctor",
      "Face detection",
      "Watermarking",
      "Multiple windows",
      "Google Search",
      "Location detection",
      "Suspicious activity",
      "Identity verification",
      "Screen res detection",
    ],
  },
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
                See how EasyHyre stacks up against other technical assessment
                platforms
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
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Platform
                      </th>
                      {competitors.map((competitor) => (
                        <th
                          key={competitor.name}
                          scope="col"
                          className={`px-3 py-3.5 text-center text-sm font-semibold ${
                            competitor.highlight
                              ? "bg-indigo-50 text-indigo-900"
                              : "text-gray-900"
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
                            {competitor.description}
                          </p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {/* Products */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Products
                      </th>
                    </tr>
                    {featureCategories[0].features.map((feature) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map((competitor) => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? "bg-indigo-50" : ""
                            }`}
                          >
                            {competitor.products.includes(feature) ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Question Types */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Question Types
                      </th>
                    </tr>
                    {featureCategories[1].features.map((feature) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map((competitor) => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? "bg-indigo-50" : ""
                            }`}
                          >
                            {competitor.questionTypes.includes(feature) ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Cheating Detection */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Cheating Detection
                      </th>
                    </tr>
                    {featureCategories[2].features.map((feature) => (
                      <tr key={feature}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {feature}
                        </td>
                        {competitors.map((competitor) => (
                          <td
                            key={`${competitor.name}-${feature}`}
                            className={`px-3 py-4 text-sm text-gray-500 text-center ${
                              competitor.highlight ? "bg-indigo-50" : ""
                            }`}
                          >
                            {competitor.cheatingDetection.includes(feature) ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}

                    {/* Pricing */}
                    <tr className="bg-gray-50">
                      <th
                        colSpan={competitors.length + 1}
                        className="px-3 py-2 text-left text-sm font-semibold text-gray-900"
                      >
                        Pricing
                      </th>
                    </tr>
                    <tr>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        Pricing Details
                      </td>
                      {competitors.map((competitor) => (
                        <td
                          key={`${competitor.name}-pricing`}
                          className={`px-3 py-4 text-sm text-gray-500 ${
                            competitor.highlight ? "bg-indigo-50" : ""
                          }`}
                        >
                          <ul className="list-disc pl-5 space-y-1">
                            {competitor.pricing.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 flex items-start gap-2 text-sm text-gray-500">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p>
              This comparison is based on publicly available information and may
              not reflect the most recent updates to each platform. Features and
              pricing are subject to change. Please contact each provider for
              the most up-to-date information.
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
