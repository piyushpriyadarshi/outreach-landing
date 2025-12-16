import React from "react";
import { Container } from "@mui/material";
import { Zap, BarChart2, Users, Shield, Check } from "lucide-react";

const AboutUs: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-indigo-700/80" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 mb-6">
              <Zap className="h-4 w-4 mr-2" />
              Transforming Hiring
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              About EasyHyre
            </h1>
            <p className="mt-6 text-xl text-indigo-100">
              Next-generation hiring assessments that go beyond resumes to
              identify true talent through intelligent, skill-based evaluations.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-indigo-600 uppercase tracking-wider font-medium mb-4">
              Our Mission
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Enabling data-driven hiring decisions with accuracy and fairness
            </h2>
            <div className="grid gap-8 sm:grid-cols-3 mt-12">
              {[
                {
                  icon: BarChart2,
                  title: "Precision",
                  description: "Real performance metrics replace gut feeling",
                },
                {
                  icon: Users,
                  title: "Efficiency",
                  description: "Streamline interviews with structured workflows",
                },
                {
                  icon: Shield,
                  title: "Fairness",
                  description: "Reduce bias with standardized evaluations",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow"
                >
                  <item.icon className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Values Section */}
      <div className="py-20 bg-gray-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Who We Support
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Recruiters",
                  description:
                    "Hire faster and smarter with automated skill validation",
                },
                {
                  title: "Hiring Managers",
                  description:
                    "Gain deeper candidate insights beyond resume bullet points",
                },
                {
                  title: "Companies",
                  description:
                    "Build high-performing teams with confidence using real performance data",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 bg-indigo-100 p-2 rounded-lg mr-4">
                    <Check className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Stats Section */}
      <div className="bg-indigo-700 py-16">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "95%", label: "Evaluation Accuracy" },
              { value: "10K+", label: "Assessments" },
              { value: "40+", label: "Skills Tested" },
              { value: "4.8/5", label: "Customer Rating" },
            ].map((stat, index) => (
              <div key={index} className="px-4 py-6">
                <p className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-indigo-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default AboutUs;
