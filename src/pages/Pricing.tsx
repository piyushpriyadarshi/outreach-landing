import React from "react";
import { CheckCircle } from 'lucide-react';
import { Link } from "react-router-dom";

interface PricingPlan {
  subscription: string;
  price: string;
  caption: string;
  lists: string[];
  labelAction: string;
  highlight?: boolean;
  to?: string;
}

const pricingPlans: PricingPlan[] = [
  {
    subscription: "Basic",
    price: "Free",
    caption: "Free plan",
    lists: [
      "Monthly 5 FREE credit assessment",
      "0 credits for Interview",
      "Extra add on Price: $3 per credit",
      "Access to assessments: Coding, Paragraph, and MCQ problems",
      "File-upload question feature",
      "Custom ATS integrations",
      "Pay-as-you-go model (purchase credits as needed)",
    ],
    labelAction: "Upgrade to Add AI Interview",
    to: "/demo?source=pricing",
  },
  {
    subscription: "Pro",
    price: "$7 per credit",
    caption: "",
    lists: [
      "Access to assessments: Coding, Paragraph, and MCQ problems",
      "File-upload question feature",
      "Enabled AI Interview feature (both assessments and interviews available with credits)",
      "Custom ATS integrations",
    ],
    labelAction: "Get Started",
    highlight: true,
    to: "/demo?source=pricing",
  },
  {
    subscription: "Enterprise",
    price: "Custom pricing",
    caption: "",
    lists: [],
    labelAction: "Contact Sales",
    to: "/demo?source=pricing",
  },
];

interface PricingCardProps {
  plan: PricingPlan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
  const { subscription, price, caption, lists, to, labelAction, highlight } = plan;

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
        <span className="text-4xl font-extrabold text-gray-900">{price}</span>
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
            subscription === "Basic"
              ? "bg-gray-200 text-gray-500"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {labelAction}
        </button>
      </Link>
    </div>
  );
};

const Pricing: React.FC = () => {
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.subscription}
              plan={plan}
            />
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-500">
            All plans include a 14-day free trial. No credit card required.
            <br />
            Need a custom plan? <a href="/contact" className="text-blue-600 font-medium">Contact our sales team</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;