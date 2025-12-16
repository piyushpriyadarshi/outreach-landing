import {
  ArrowRight,
  Check,
  Code,
  Cpu,
  Shield,
  BarChart2,
  Zap,
  FileSearch,
  Plug2,
} from "lucide-react";
import React from "react";
import getUrlConfig from "../urlConfig";
import { Link } from "react-router-dom";

const Assessment = () => {
  const urlConfig = getUrlConfig();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pt-16">
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-12">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 mb-4">
                <Zap className="h-4 w-4 mr-2" />
                Powerful Assessment Tool
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                <span className="block text-indigo-600">
                  Assessment Platform
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Evaluate technical skills effectively with our comprehensive
                assessment platform. Make data-driven hiring decisions with
                confidence.
              </p>

              <div className="space-y-5 mb-8">
                {[
                  {
                    icon: Code,
                    text: "Multi-language support for all major programming languages",
                  },
                  {
                    icon: FileSearch,
                    text: "Custom test cases with weighted scoring",
                  }, // or FileText, FileInput
                  {
                    icon: Cpu,
                    text: "Real-time code execution and evaluation",
                  }, // or Zap, Lightning
                  { icon: Shield, text: "Advanced anti-cheating measures" }, // or EyeOff, Lock
                  { icon: BarChart2, text: "Detailed performance analytics" }, // or Activity, PieChart
                  { icon: Plug2, text: "ATS integration capabilities" }, // or Share2, Link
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
                <Link to={urlConfig.auth.free_trial}>
                  <button
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-lg hover:shadow-indigo-300/50"
                    onClick={() => {}}
                  >
                    Start Free Trial
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </button>
                </Link>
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
                    alt="Assessment Platform Interface"
                    className="w-full h-auto object-cover aspect-video"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="text-white">
                        <h3 className="text-xl font-semibold mb-2">
                          Live Coding Environment
                        </h3>
                        <p className="text-gray-300">
                          {" "}
                          {/* Darker text for better contrast */}
                          Real-time evaluation with syntax highlighting and
                          auto-completion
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
                        {" "}
                        {/* Darker text */}
                        95% Accuracy
                      </h4>
                    </div>
                    <p className="text-gray-800 text-sm">
                      {" "}
                      {/* Darker text */}
                      In skill evaluation based on industry benchmarks
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center mb-3">
                      <div className="bg-blue-100 p-2 rounded-lg mr-3">
                        <BarChart2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {" "}
                        {/* Darker text */}
                        500+ Companies
                      </h4>
                    </div>
                    <p className="text-gray-800 text-sm">
                      {" "}
                      {/* Darker text */}
                      Trust our platform for their hiring needs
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
              { value: "10M+", label: "Assessments" },
              { value: "40+", label: "Languages" },
              { value: "95%", label: "Accuracy" },
              { value: "4.9/5", label: "Rating" },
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
    </div>
  );
};

export default Assessment;
