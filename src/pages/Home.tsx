import React from "react";
import { SEO } from "../components/SEO";
import { SchemaOrg } from "../components/SchemaOrg";
import { Hero } from "../components/Hero";
import { ReviewsSlider } from "../components/ReviewsSlider";
import { FeatureBrag } from "../components/FeatureBrag";
import { reviews } from "../data/reviews";
import {
  Zap,
  Users,
  Trophy,
  BarChart,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const codingChallengeFeatures = {
  title: "Advanced Coding Challenges",
  subtitle:
    "Comprehensive assessment platform with powerful features to evaluate technical skills effectively",
  features: [
    {
      title: "Multi-Language Support",
      description:
        "Support for all major programming languages including Java, Python, JavaScript, C++, and more",
    },
    {
      title: "Custom Test Cases",
      description:
        "Create specific test cases with custom inputs and expected outputs to thoroughly evaluate solutions",
    },
    {
      title: "Weighted Scoring",
      description:
        "Assign different weights to test cases to evaluate both basic functionality and edge cases",
    },
    {
      title: "Performance Analytics",
      description:
        "Track detailed metrics including time spent, execution time, and solution approach",
    },
  ],
  imageSrc:
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop",
  imageAlt: "Coding interface showing multiple programming languages",
};

const antiCheatingFeatures = {
  title: "Advanced Anti-Cheating System",
  subtitle:
    "State-of-the-art protection to ensure fair and authentic assessments",
  features: [
    {
      title: "AI-Powered Plagiarism Detection",
      description:
        "Advanced algorithms to detect code similarity and potential plagiarism across submissions",
    },
    {
      title: "Real-time Monitoring",
      description:
        "Track candidate activities and detect suspicious behavior during assessments",
    },
    {
      title: "Tab Switch Detection",
      description:
        "Identify when candidates attempt to access external resources or switch applications",
    },
    {
      title: "Code Analysis",
      description:
        "Analyze code patterns and complexity to verify authentic solutions",
    },
  ],
  imageSrc:
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
  imageAlt: "Security and monitoring system interface",
  darkMode: true,
};

const stats = [
  { id: 1, name: "Companies Trust Us", value: "500+" },
  { id: 2, name: "Technical Assessments", value: "100K+" },
  { id: 3, name: "Success Rate", value: "98%" },
  { id: 4, name: "Time Saved per Hire", value: "70%" },
];

const benefits = [
  {
    icon: Zap,
    title: "Faster Hiring Process",
    description:
      "Reduce your time-to-hire by up to 70% with our streamlined assessment platform",
  },
  {
    icon: Users,
    title: "Better Quality Hires",
    description:
      "Make data-driven decisions to ensure you hire the best technical talent",
  },
  {
    icon: Trophy,
    title: "Improved Candidate Experience",
    description:
      "Provide a seamless and professional assessment experience for candidates",
  },
  {
    icon: BarChart,
    title: "Detailed Analytics",
    description:
      "Get comprehensive insights into candidate performance and hiring metrics",
  },
];

const integrations = [
  {
    name: "GitHub",
    logo: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    name: "GitLab",
    logo: "https://images.unsplash.com/photo-1586374579358-9d19d632b6df?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    name: "Slack",
    logo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    name: "Jira",
    logo: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?auto=format&fit=crop&q=80&w=200&h=200",
  },
];

export function HomePage() {
  return (
    <>
      <SEO
        title="EasyHyre - Technical Assessment Platform"
        description="Comprehensive technical assessment platform that helps you evaluate candidates effectively, prevent cheating, and make data-driven hiring decisions."
      />
      <SchemaOrg
        type="Organization"
        url="https://easyhyre.com"
        title="EasyHyre"
        description="Leading technical assessment platform for modern hiring"
      />
      <div className="min-h-screen bg-gray-50" data-page-loaded>
        {/* Hero Section */}
        <Hero />

        {/* Benefits Section */}
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Choose EasyHyre?
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Transform your technical hiring process with our comprehensive
                platform
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex flex-col items-start"
                  >
                    <div className="rounded-lg bg-indigo-600 p-2 ring-1 ring-indigo-600/10">
                      <benefit.icon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <dt className="mt-4 font-semibold text-gray-900">
                      {benefit.title}
                    </dt>
                    <dd className="mt-2 leading-7 text-gray-600">
                      {benefit.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* First Feature Brag */}
        <FeatureBrag {...codingChallengeFeatures} />

        {/* Stats Section */}
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:max-w-none">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Trusted by Leading Tech Companies
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                  Our platform has helped companies worldwide streamline their
                  technical hiring process
                </p>
              </div>
              <dl className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="bg-gray-50 rounded-xl p-8 text-center"
                  >
                    <dt className="text-sm font-semibold leading-6 text-gray-600">
                      {stat.name}
                    </dt>
                    <dd className="mt-2 text-3xl font-semibold tracking-tight text-indigo-600">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Second Feature Brag */}
        <FeatureBrag {...antiCheatingFeatures} />

        {/* Integrations Section */}
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Seamless Integrations
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Connect with your favorite tools and streamline your workflow
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-12 sm:max-w-xl sm:grid-cols-4 sm:gap-x-10 lg:mx-0 lg:max-w-none">
              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="flex flex-col items-center"
                >
                  <img
                    className="w-16 h-16 object-contain rounded-lg"
                    src={integration.logo}
                    alt={integration.name}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    {integration.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews slider section */}
        <ReviewsSlider reviews={reviews} />

        {/* CTA Section */}
        <div className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Transform Your Hiring Process?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
                Join hundreds of companies who trust EasyHyre to find their next
                great engineer.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <a
                  href="/signup"
                  className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Get started
                  <ArrowRight className="ml-2 -mr-1 h-5 w-5 inline-block" />
                </a>
                <a
                  href="/demo"
                  className="text-sm font-semibold leading-6 text-white"
                >
                  Schedule demo <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="mt-8 flex items-center justify-center gap-x-4">
                {[
                  "No credit card required",
                  "14-day free trial",
                  "Cancel anytime",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-x-2">
                    <CheckCircle className="h-5 w-5 text-indigo-400" />
                    <span className="text-sm text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
