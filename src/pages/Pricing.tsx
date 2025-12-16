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
    subscription: "Basic Plan",
    price: "Always Free",
    caption: "Our Basic Plan is perfect for individuals and small teams looking to explore our assessment tools.",
    lists: [
      "Monthly Credits: 5 FREE credit assessments",
      "Assessment Types: Access to Coding, Paragraph, and Multiple Choice Question (MCQ) problems",
      "Question Features: File-upload question feature",
      "Integrations: Custom ATS integrations",
      "Credit Model: Pay-as-you-go (purchase additional credits as needed)",
    ],
    labelAction: "Get Started",
    to: "/demo?source=pricing",
  },
  {
    subscription: "Pro Plan",
    price: "$100 per month",
    caption: "The Pro Plan is designed for growing businesses that require more robust assessment capabilities and advanced features.",
    lists: [
      "Everything in Basic Plan",
      "Licenses: 45 licenses included per month (effective rate of $2.22 per license, unused licenses carry forward)",
      "Assessment Types: Access to Coding, Paragraph, and MCQ problems",
      "Question Features: Bulk Questions upload feature",
      "AI Features: AI Questions Generation for coding and MCQs",
      "Support: Whitelabeled support",
      "Integrations: Custom ATS integrations",
    ],
    labelAction: "Get Started",
    highlight: true,
    to: "/demo?source=pricing",
  },
  {
    subscription: "Enterprise Plan",
    price: "Custom Pricing",
    caption: "Our Enterprise Plan is tailored for large organizations with specific needs and high-volume assessment requirements.",
    lists: [
      "Contact Sales for a custom quote.",
      "Minimum Licenses: Starting from 250 licenses.",
      "Tiered Pricing for Licenses:",
      "250-500 Licenses: as low as $2.00 per license",
      "501-1000 Licenses: as low as $1.80 per license",
      "1001+ Licenses: As low as $1.50 per license",
    ],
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
          <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
            Additional Add-ons (Available with any plan)
          </h3>
          <div className="text-lg text-gray-600 space-y-2">
            <p>
              <span className="font-bold">AI Interview Feature (Coming Soon!):</span> $6 per credit for integrated interview access.
            </p>
            <p>
              <span className="font-bold">Extra Assessment Credit:</span> $3 per assessment
            </p>
            <p>
              <span className="font-bold">Extra AI Interview Credit:</span> $6 per AI interview
            </p>
          </div>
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