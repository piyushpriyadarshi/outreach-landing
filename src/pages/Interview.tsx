import {
  ArrowRight,
  Check,
  BrainCircuit,
  Sparkles,
  Shield,
  BarChart2,
  Video,
  ClipboardList,
  Plug2,
  Users,
  LayoutTemplate,
  Activity,
  MessageSquareText,
  PlugZap,
} from "lucide-react";
import React from "react";
import getUrlConfig from "../urlConfig";
import { Link } from "react-router-dom";

const Interview = () => {
  const urlConfig = getUrlConfig();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pt-16">
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-12">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 mb-4">
                <Sparkles className="h-4 w-4 mr-2" />
                AI Interview Platform
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                <span className="block text-indigo-600">
                  Intelligent Interview Platform
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your hiring process with AI-powered interviews that
                deliver unbiased, data-driven candidate evaluations at scale.
              </p>

              <div className="space-y-5 mb-8">
                {[
                  {
                    icon: BrainCircuit,
                    text: "AI-assisted interview scoring and insights",
                  },
                  {
                    icon: ClipboardList,
                    text: "Structured interview templates for all roles",
                  },
                  {
                    icon: Activity,
                    text: "Real-time transcription and behavioral analysis",
                  },
                  { 
                    icon: Shield, 
                    text: "Bias detection and mitigation features" 
                  },
                  { 
                    icon: BarChart2, 
                    text: "Comprehensive candidate analytics" 
                  },
                  { 
                    icon: PlugZap, 
                    text: "Seamless ATS integration" 
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <item.icon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <p className="text-lg text-gray-700">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/demo">
                  <button
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-lg hover:shadow-indigo-300/50"
                    onClick={() => {}}
                  >
                    Request Demo
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </button>
                </Link>
                <a
                  href="mailto:support@easyhyre.co?subject=Inquiry%20about%20EasyHyre&body=Hi,%0AI%20want%20to%20write%20to%20express%20my%20interest%20in%20EasyHyre,%0ACan%20you%20please%20help%20me,"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-indigo-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 border border-gray-200 shadow-sm hover:shadow-md"
                >
                  Contact Sales
                  <ArrowRight className="ml-3 h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="relative">
              {/* Decorative background element */}
              <div className="absolute -inset-4 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl transform rotate-1 opacity-70"></div>

              {/* Main image card */}
              <div className="relative">
                {/* Decorative background element with darker shadow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-gray-900/5 to-gray-900/10 rounded-3xl transform rotate-1"></div>

                {/* Main image card with darker overlay */}
                <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                    alt="AI Interview Platform Interface"
                    className="w-full h-auto object-cover aspect-video"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="text-white">
                        <h3 className="text-xl font-semibold mb-2">
                          AI-Powered Interview Dashboard
                        </h3>
                        <p className="text-gray-300">
                          Real-time insights, candidate scoring, and behavioral analysis
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats cards with darker borders */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center mb-3">
                      <div className="bg-green-100 p-2 rounded-lg mr-3">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        78% Faster
                      </h4>
                    </div>
                    <p className="text-gray-800 text-sm">
                      Interview-to-hire timeline reduction
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center mb-3">
                      <div className="bg-blue-100 p-2 rounded-lg mr-3">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        300+ Teams
                      </h4>
                    </div>
                    <p className="text-gray-800 text-sm">
                      Using our platform for hiring
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "50K+", label: "Interviews" },
              { value: "42%", label: "Hire Quality" },
              { value: "4.8/5", label: "Satisfaction" },
              { value: "78%", label: "Time Saved" },
            ].map((stat, index) => (
              <div key={index} className="px-4 py-6">
                <p className="text-4xl font-bold text-indigo-600 mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trusted By Section */}
      <div className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-gray-500 text-sm mb-8">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {["Google", "Microsoft", "Amazon", "JPMorgan", "Salesforce", "Uber"].map((company) => (
              <div key={company} className="text-gray-600 font-medium">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Interview;