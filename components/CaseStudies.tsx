
import React from 'react';
import { Section } from './Section';
import { CASE_STUDIES } from '../constants';
import type { CaseStudy } from '../types';

const CaseStudyCard: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <div className="group bg-black/30 rounded-lg overflow-hidden border border-blue-900/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:border-blue-700">
    <img src={study.image} alt={study.business} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-white">{study.business}</h3>
      <p className="text-sm text-blue-300 mb-4">{study.industry}</p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {study.metrics.map((metric, i) => (
          <div key={i}>
            <p className="text-2xl font-bold text-violet-400">{metric.value}</p>
            <p className="text-xs text-gray-400">{metric.label}</p>
          </div>
        ))}
      </div>
      <p className="text-gray-300 text-sm mb-4">{study.description}</p>
      <a href="#" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">View Full Case Study &rarr;</a>
    </div>
  </div>
);

export const CaseStudies = () => (
  <Section id="case-studies" title="Real Results, Real Growth">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {CASE_STUDIES.slice(0, 8).map((study, index) => ( // Show 8 for a clean grid
            <CaseStudyCard key={index} study={study} />
        ))}
    </div>
  </Section>
);
