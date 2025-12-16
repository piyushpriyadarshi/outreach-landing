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
import useResponsive from "../hooks/useResponsive";
import { LANGUAGES } from "../constants/languages";

import SearchIcon from "@mui/icons-material/Search";
import SecurityIcon from "@mui/icons-material/Security";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import FileOpenOutlinedIcon from "@mui/icons-material/FileOpenOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import ContentCutOutlinedIcon from "@mui/icons-material/ContentCutOutlined";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import { useNavigate } from "react-router-dom";

const codingChallengeFeatures = {
  title: "Advanced Coding Challenges",
  subtitle:
    "Comprehensive assessment platform with powerful features to evaluate hiring skills effectively",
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

const PRODUCT_TAGS = [
  "UX/UI",
  "Figma",
  "Financial Analyst",
  "Spring Framework",
  "Cloud",
  "Azure",
  "JavaScript",
  "AWS",
  "Python",
  "Java",
  "C++",
  "TypeScript",
  "React",
  "Angular",
  "Vue",
  "Node.js",
  "Django",
  "GraphQL",
  "SQL",
  "MongoDB",
  "PostgreSQL",
  "Machine Learning",
  "Data Structures",
  "Algorithms",
  "Big Data",
  "DevOps",
  "CI/CD",
  "Docker",
];

const stats = [
  { id: 1, name: "Companies Trust Us", value: "500+" },
  { id: 2, name: "hiring Assessments", value: "100K+" },
  { id: 3, name: "Success Rate", value: "98%" },
  { id: 4, name: "Time Saved per Hire", value: "70%" },
];

const accordianSection = [
  {
    heading: "What is EasyHyre ?",
    descryption:
      "EasyHyre is an online platform designed to simplify the hiring process by enabling companies to conduct assessments and tests for evaluating candidates efficiently and accurately.",
  },
  {
    heading: "Who can use EasyHyre ?",
    descryption:
      "EasyHyre is ideal for businesses of all sizes, recruitment agencies, and HR professionals looking to streamline their hiring process through online assessments.",
  },
  {
    heading: "How does EasyHyre work ?",
    descryption:
      "EasyHyre allows recruiters to create customized tests, invite candidates to take them online, and receive detailed reports and analytics to evaluate their performance.",
  },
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
      "Make data-driven decisions to ensure you hire the best hiring talent",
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

const cheatingPreventionSection = {
  points1: [
    {
      title: "Cheating-proofing",
      link: "www.google.com",
      icon: SecurityIcon,
      toolTipContent:
        "Ensure candidates cannot cheat during assessments with our robust proctoring tools.",
    },
    {
      title: "IP Detection",
      link: "www.google.com",
      icon: WarningAmberIcon,
      toolTipContent:
        "Track IP addresses to verify candidate identity and location for secure testing.",
    },
    {
      title: "Google Search",
      link: "www.google.com",
      icon: SearchIcon,
      toolTipContent:
        "Restrict access to Google searches and other resources to maintain test integrity.",
    },
    {
      title: "Code Playback",
      link: "www.google.com",
      icon: PlayCircleOutlinedIcon,
      toolTipContent:
        "Review code playback to understand the candidate’s thought process and detect anomalies.",
    },
  ],

  points2: [
    {
      title: "Video Responses",
      link: "www.google.com",
      icon: VideocamOutlinedIcon,
      toolTipContent:
        "Capture video responses for a comprehensive view of candidates' communication skills.",
    },
    {
      title: "Tab Leaving",
      link: "www.google.com",
      icon: ExitToAppOutlinedIcon,
      toolTipContent:
        "Monitor tab activity to detect if candidates leave the test environment during assessments.",
    },
    {
      title: "AI/ChatGPT Detection",
      link: "www.google.com",
      icon: FileOpenOutlinedIcon,
      toolTipContent:
        "Identify use of AI tools like ChatGPT to ensure genuine test responses.",
    },
    {
      title: "Copy/Paste Detection",
      link: "www.google.com",
      icon: ContentCutOutlinedIcon,
      toolTipContent:
        "Detect and track copy-paste actions to prevent unauthorized information sharing.",
    },
  ],
};

export function HomePage() {
  
  const isMobile = useResponsive("down", "sm");
  const navigate = useNavigate();

  return (
    <>
      <SEO
        title="EasyHyre - hiring Assessment Platform"
        description="Comprehensive hiring assessment platform that helps you evaluate candidates effectively, prevent cheating, and make data-driven hiring decisions."
      />
      <SchemaOrg
        type="Organization"
        url="https://easyhyre.com"
        title="EasyHyre"
        description="Leading hiring assessment platform for modern hiring"
      />
      <div className="min-h-screen bg-gray-50" data-page-loaded>
        {/* Hero Section */}
        <Hero />

        {/* Brand Section */}
        <div id="brand" className="container mx-auto px-4">
          <img
            src="/assets/brand_up.svg"
            alt="BRAND"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>

        {/* Library Section */}
        <div id="library" className="container mx-auto px-4">
          <div className="mt-28 text-center">
            <h1 className={`font-bold ${isMobile ? "text-2xl" : "text-4xl"}`}>
              Select from a library of 100+ assessment questions
            </h1>
            <p className="text-lg mt-6 mb-6">
              Customize questions for engineering, data science, product
              management roles, and more.
            </p>
            <div className="max-w-full">
              <img
                alt="image"
                src="https://cdn.easyhyre.co/icons/home-page/home/library.png"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Languages Section */}
        <div id="languages" className="container mx-auto px-4">
          <div className="mt-28 text-center">
            <h1 className={`font-bold ${isMobile ? "text-2xl" : "text-4xl"}`}>
              Filter for specific languages, skills, or technologies{" "}
            </h1>
            <p className="text-lg mt-6 mb-6">
              Our world-class IDE allows candidates to easily solve challenges
              directly online.{" "}
            </p>

            <div className="bg-[#f6f8fc] border border-[#e8eaee] rounded-md">
              <div className="flex flex-wrap justify-center gap-2 p-16 rounded-md">
                {LANGUAGES.map((language, index) => (
                  <div
                    key={index}
                    className="flex items-center border border-gray-300 rounded-2xl px-4 py-1 bg-white"
                  >
                    <img
                      src={language.icon}
                      alt={language.label}
                      className="h-6 mr-1"
                    />
                    <span className="text-sm font-medium">
                      {language.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* <div className="flex justify-center mb-8">
                <button
                  className="border border-indigo-400 px-6 py-4 text-lg font-medium rounded-md flex items-center gap-2 hover:text-white hover:bg-indigo-700 transition"
                  onClick={() =>
                    window.open("https://help.easyhyre.co", "_blank")
                  }
                >
                  See all languages
                  <KeyboardDoubleArrowRightIcon
                  // sx={{ fill: "indigo", "&:hover": { fill: "white" } }}
                  />
                </button>
              </div> */}
            </div>
          </div>
        </div>

        {/* Product Section */}
        <div id="product" className="container mx-auto px-4">
          <div className="mt-28 text-center">
            <h1 className={`font-bold ${isMobile ? "text-2xl" : "text-4xl"}`}>
              10,000+ questions for product, design, HR, and more{" "}
            </h1>
            <p className="text-lg mt-6 mb-6">
              Ask interpersonal questions and enable video responses from
              candidates.{" "}
            </p>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Left Column - Tags */}
              <div
                className={`flex flex-wrap gap-4 ${
                  isMobile ? "justify-center" : "justify-end"
                }`}
              >
                {PRODUCT_TAGS.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-lg p-2 px-4 rounded-md"
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* Right Column - Image */}
              <div className="w-full max-w-full">
                <img
                  src="https://cdn.easyhyre.co/icons/home-page/home/questions.png"
                  alt="image"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Cheating Section */}
        <div id="cheating" className="bg-[#ADC9F3]">
          <div className="container mx-auto mt-28 px-4">
            <div className="py-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Section */}
                <div className="text-center md:text-left">
                  <h2 className="font-bold text-3xl">
                    Cheating prevention and detection{" "}
                  </h2>

                  {/* Points Section */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-6">
                      {cheatingPreventionSection.points1.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <button className="bg-[#3379E1] p-3 rounded-full">
                            {/* <Iconify
                              className="text-white text-lg"
                              icon={item.icon}
                            /> */}
                            <item.icon className="text-white text-lg" />
                          </button>
                          <span className="text-lg">{item.title}</span>
                          <div className="group relative">
                            <ErrorOutlineIcon className="text-[#1F4987] cursor-pointer text-sm" />
                            <div className="absolute hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded-md bottom-full left-1/2 transform -translate-x-1/2">
                              {item?.toolTipContent}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-6">
                      {cheatingPreventionSection.points2.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <button className="bg-[#3379E1] p-3 rounded-full">
                            {/* <Iconify
                              className="text-white text-lg"
                              icon={item.icon}
                            /> */}
                            <item.icon className="text-white text-lg" />
                          </button>
                          <span className="text-lg">{item.title}</span>
                          <div className="group relative">
                            <ErrorOutlineIcon className="text-[#1F4987] cursor-pointer text-sm" />
                            <div className="absolute hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded-md bottom-full left-1/2 transform -translate-x-1/2">
                              {item?.toolTipContent}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Button */}
                  {/* <div className="mt-12">
                    <button
                      className="border-2 border-indigo-800 px-6 py-3 text-indigo text-lg rounded-md hover:bg-indigo-800 hover:text-white transition-all"
                      onClick={() =>
                        window.open(
                          "https://assessment-stage.easyhyre.co/report/session/2e86d182-f5cf-4f15-aab6-133a1da5f0f8",
                          "_blank"
                        )
                      }
                    >
                      See report with cheating detection
                    </button>
                  </div> */}
                </div>

                {/* Right Section - Image */}
                <div className="w-full">
                  <img
                    src={"https://cdn.easyhyre.co/icons/assessment-report.jpeg"}
                    alt="image"
                    className="w-full h-[450px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Choose EasyHyre?
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Transform your  hiring process with our comprehensive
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
                  Discovered by Top Companies
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                 Choose EasyHyre for your hiring needs and ai powered assessment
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

        {/* FAQS section */}
        <div id="faqs" className="container mx-auto mt-28 mb-12 px-4">
          {/* Heading */}
          <h2 className="text-center font-bold text-3xl md:text-5xl">FAQs </h2>

          {/* FAQ Accordion */}
          <div className="mt-16 flex flex-col gap-4">
            {accordianSection.map((item, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 text-lg font-semibold bg-gray-100 hover:bg-gray-200 transition-all"
                  onClick={() =>
                    document
                      .getElementById(`faq-${index}`)
                      ?.classList.toggle("hidden")
                  }
                >
                  {item.heading}
                  <span className="text-gray-500">
                    <svg
                      className="w-6 h-6 transform transition-transform rotate-0"
                      id={`icon-${index}`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6"></path>
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-${index}`}
                  className="hidden p-4 bg-white text-gray-700"
                >
                  {item.descryption}
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="mt-8 text-center">
            <button
              className="bg-indigo-600 text-white px-6 py-3 text-lg rounded-md hover:bg-blue-700 transition-all
              "
              onClick={() => navigate("faqs")}
            >
              View More FAQs
            </button>
          </div>
        </div>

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
                {/* <a
                  href="/demo"
                  className="text-sm font-semibold leading-6 text-white"
                >
                  Schedule demo <span aria-hidden="true">→</span>
                </a> */}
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
