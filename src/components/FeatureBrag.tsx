import React from 'react';
import { Check } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
}

interface FeatureBragProps {
  title: string;
  subtitle: string;
  features: Feature[];
  imageSrc: string;
  imageAlt: string;
  darkMode?: boolean;
}

export function FeatureBrag({
  title,
  subtitle,
  features,
  imageSrc,
  imageAlt,
  darkMode = false,
}: FeatureBragProps) {
  const textColor = darkMode ? 'text-white' : 'text-white';
  const subtitleColor = darkMode ? 'text-gray-300' : 'text-gray-100';
  const overlayColor = darkMode 
    ? 'bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/95'
    : 'bg-gradient-to-r from-gray-900/80 via-gray-900/75 to-gray-900/80';

  return (
    <section className="relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${overlayColor}`} />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">
          <h2 className={`text-3xl sm:text-4xl font-bold ${textColor} mb-4`}>
            {title}
          </h2>
          <p className={`text-lg ${subtitleColor} mb-12`}>
            {subtitle}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-500/20 backdrop-blur-sm flex items-center justify-center mt-1 border border-indigo-500/30">
                <Check className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className={`text-lg font-semibold ${textColor} mb-2`}>
                  {feature.title}
                </h3>
                <p className={`${subtitleColor}`}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}