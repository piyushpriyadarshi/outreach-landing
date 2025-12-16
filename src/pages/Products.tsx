import React from "react";
import { Video, BrainCircuit, Clock, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { SchemaOrg } from "../components/SchemaOrg";

export function Products() {
  return (
    <>
      <SEO
        title="Our Products - Technical Assessment & AI Interviews"
        description="Discover EasyHyre's suite of technical assessment tools and AI-powered interview solutions for modern tech hiring."
        canonical="https://easyhyre.com/products"
      />
      <SchemaOrg
        type="Product"
        url="https://easyhyre.com/products"
        title="EasyHyre Technical Assessment Platform"
        description="Comprehensive technical assessment platform with multi-language support, custom test cases, and advanced anti-cheating measures."
      />
      <div className="min-h-screen bg-gray-50 pt-16" data-page-loaded>
        {/* Assessment Product Section */}
        <div className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                  Technical Assessment Platform
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Evaluate technical skills effectively with our comprehensive
                  assessment platform. Make data-driven hiring decisions with
                  confidence.
                </p>
                <div className="space-y-4 mb-6">
                  {[
                    "Multi-language support for all major programming languages",
                    "Custom test cases with weighted scoring",
                    "Real-time code execution and evaluation",
                    "Advanced anti-cheating measures",
                    "Detailed performance analytics",
                    "ATS integration capabilities",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-white" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <button
                  className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                  onClick={() => {}}
                >
                  Try it Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                    alt="Assessment Platform Interface"
                    className="rounded-lg shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interview Product Section */}
        <div className="bg-gray-50 py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                      <Video className="h-16 w-16 text-indigo-300" />
                    </div>
                    <div className="absolute inset-0 bg-indigo-100/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <BrainCircuit className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
                        <p className="text-lg font-semibold text-indigo-900">
                          AI-Powered Interview Platform
                        </p>
                        <p className="text-sm text-indigo-700">
                          Preview Coming Soon
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="h-6 w-6 text-indigo-600" />
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                    Coming Soon
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                  AI-Powered Technical Interviews
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Transform your technical interviews with our upcoming
                  AI-powered platform. Get consistent evaluation, reduce bias,
                  and make better hiring decisions.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    "AI-assisted interview scoring",
                    "Structured interview templates",
                    "Real-time transcription and analysis",
                    "Behavioral assessment tools",
                    "Collaborative evaluation dashboard",
                    "Integration with ATS systems",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full border-2 border-indigo-600" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>
                <button
                  className="inline-flex items-center px-6 py-3 text-base font-semibold text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100"
                  onClick={() => {}}
                >
                  Join Waitlist
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
