import React from 'react';
import { featuresData } from '../../data/features';

const Features = () => {
  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section heading */}
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {featuresData.title}
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          {featuresData.subtitle}
        </p>

        {/* Card grid */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuresData.features.map((feature, index) => (
            <div
              key={index}
              className="relative bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="mx-auto flex-inline items-center justify-center w-16 h-auto rounded-xl bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-600 text-3xl">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {feature.category}
              </h3>
              <p className="mt-1 text-sm font-medium text-indigo-500">
                {feature.tagline}
              </p>
              <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Highlights */}
              <ul className="mt-6 space-y-2 text-sm text-gray-700 text-left">
                {feature.highlight.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-500 mt-0.5">✔</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Hover effect border glow */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent hover:ring-indigo-200 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;