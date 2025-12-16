import React, { useState } from "react";
import { CheckCircle } from 'lucide-react';
import { Link } from "react-router-dom";

interface PricingPlan {
  subscription: string;
  price: {
    monthly: number;
    yearly: number;
  };
  caption: string;
  lists: string[];
  labelAction: string;
  highlight?: boolean;
  to?:string
}

const pricingPlans: PricingPlan[] = [
  {
    subscription: "Basic",
    price: { monthly: 0, yearly: 0 },
    caption: "Free forever",
    lists: [
      "1 Job Post",
      "Up to 10 Candidate Views",
      "Basic Applicant Tracking",
      "Email Support",
    ],
    labelAction: "Current Plan",
  },
  {
    subscription: "Starter",
    price: { monthly: 29.99, yearly: 290.99 },
    caption: "Save 20% with annual billing",
    lists: [
      "5 Job Posts",
      "Up to 100 Candidate Views",
      "Advanced Applicant Tracking",
      "Priority Email Support",
      "Access to Talent Pool",
    ],
    labelAction: "Get Started",
    highlight: true,
  },
  {
    subscription: "Premium",
    price: { monthly: 79.99, yearly: 790.99 },
    caption: "Save 30% with annual billing",
    lists: [
      "Unlimited Job Posts",
      "Unlimited Candidate Views",
      "Premium Applicant Tracking",
      "Dedicated Account Manager",
      "Access to Talent Pool",
      "Advanced Analytics & Reporting",
    ],
    labelAction: "Contact Sales",
    to:"/demo"
  },
];

interface PricingCardProps {
  plan: PricingPlan;
  isYearly: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, isYearly }) => {
  const { subscription, price, caption, lists, to,labelAction, highlight } = plan;
  const isBasic = subscription === "Basic";
  
  return (
    <div
      className={`relative rounded-2xl p-8 transition-all duration-300 hover:shadow-xl ${
        highlight 
          ? "bg-gradient-to-b from-blue-50 to-blue-100 border border-blue-200 shadow-lg" 
          : "bg-white border border-gray-200 shadow"
      }`}
    >
      {highlight && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}
      
      <div className="text-center mb-8">
        <h3 className={`text-xl font-bold mb-1 ${highlight ? "text-blue-700" : "text-gray-800"}`}>
          {subscription}
        </h3>
        <p className="text-sm text-gray-500">{caption}</p>
      </div>
      
      <div className="flex items-baseline justify-center mb-8">
        {isBasic ? (
          <span className="text-4xl font-extrabold text-gray-900">Free</span>
        ) : (
          <>
            <span className="text-xl font-medium text-gray-500">$</span>
            <span className="text-4xl font-extrabold text-gray-900 mx-1">
              {isYearly ? price.yearly : price.monthly}
            </span>
          </>
        )}
        <span className="text-sm text-gray-500 ml-1">/{isYearly ? "year" : "month"}</span>
      </div>
      
      <ul className="space-y-4 mb-8">
        {lists.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle className={`h-5 w-5 mr-2 mt-0.5 ${highlight ? "text-blue-600" : "text-green-500"}`} />
            <span className="text-gray-600">{item}</span>
          </li>
        ))}
      </ul>
      <Link to={to}>
           <button
        className={`w-full py-3 px-4 rounded-xl font-medium transition-colors duration-200 ${
          isBasic
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : subscription === "Premium"
            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
        disabled={isBasic}
      >
        {labelAction}
      </button> 
      </Link>

    </div>
  );
};

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-gray-600">
            Choose the plan that's right for your business, and start hiring the best talent today.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="flex items-center bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-lg transition ${
                !isYearly 
                  ? "bg-white shadow text-gray-900 font-medium" 
                  : "text-gray-500"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-lg transition ${
                isYearly 
                  ? "bg-white shadow text-gray-900 font-medium" 
                  : "text-gray-500"
              }`}
            >
              Yearly
              <span className="ml-2 text-xs font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                Save up to 30%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.subscription}
              plan={plan}
              isYearly={isYearly}
            />
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-500">
            All plans include a 14-day free trial. No credit card required.
            <br/>
            Need a custom plan? <a href="/contact" className="text-blue-600 font-medium">Contact our sales team</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;