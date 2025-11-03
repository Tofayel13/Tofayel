
import React from 'react';
import { Section } from './Section';
import { PRICING_PLANS } from '../constants';
import type { Plan } from '../types';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-violet-400 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const PlanCard: React.FC<{ plan: Plan }> = ({ plan }) => (
    <div className={`relative p-8 border rounded-xl flex flex-col transition-all duration-300 transform hover:-translate-y-2
        ${plan.isPopular ? 'bg-violet-900/30 border-violet-500 shadow-2xl shadow-violet-500/40' : 'bg-black/20 border-violet-800 hover:border-violet-600'}`}>
        {plan.isPopular && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-violet-500 to-blue-500 px-4 py-1 text-white text-sm font-semibold rounded-full">Most Popular</div>
        )}
        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
        <div className="mb-6">
            <span className="text-4xl font-extrabold text-white">${plan.price}</span>
            <span className="text-gray-400"> / {plan.duration}</span>
        </div>
        <ul className="space-y-4 mb-8 flex-grow">
            {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                    <CheckIcon />
                    <span className="text-gray-300">{feature}</span>
                </li>
            ))}
        </ul>
        <button className={`w-full mt-auto px-6 py-3 font-semibold rounded-lg shadow-lg transition-all duration-300
            ${plan.isPopular ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-violet-500/40 hover:scale-105' : 'bg-white/10 text-white border border-violet-400/50 hover:bg-white/20'}`}>
            Get Started
        </button>
    </div>
);


export const Pricing = () => (
    <Section id="pricing" title="Choose Your Growth Plan">
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, index) => (
                <PlanCard key={index} plan={plan} />
            ))}
        </div>
    </Section>
);
