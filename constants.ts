import type { Service, CaseStudy, Plan, Review, Quote, GalleryImage } from './types';
import React from 'react';

// Icons for services
// FIX: Replaced JSX with React.createElement to avoid parsing errors in a .ts file.
const AdsIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-10 w-10 mb-4 text-blue-400", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor"}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }))
);
const GrowthIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-10 w-10 mb-4 text-violet-400", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor"}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" }))
);
const AIIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-10 w-10 mb-4 text-indigo-400", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor"}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" }))
);


export const SERVICES: Service[] = [
  {
    // FIX: Replaced JSX with React.createElement to avoid parsing errors in a .ts file.
    icon: React.createElement(AdsIcon),
    title: 'Paid Social Media Marketing',
    description: 'Targeted ad campaigns on Meta, Instagram, LinkedIn & TikTok to maximize your reach and ROI.',
  },
  {
    // FIX: Replaced JSX with React.createElement to avoid parsing errors in a .ts file.
    icon: React.createElement(GrowthIcon),
    title: 'Google Ads & SEO Growth',
    description: 'Dominate search results with expert Google Ads management and strategic SEO to drive organic traffic.',
  },
  {
    // FIX: Replaced JSX with React.createElement to avoid parsing errors in a .ts file.
    icon: React.createElement(AIIcon),
    title: 'AI & Automation Solutions',
    description: 'Leverage AI for content creation, chatbots, and workflow automation to boost efficiency and engagement.',
  },
];

export const CASE_STUDIES: CaseStudy[] = Array.from({ length: 10 }, (_, i) => ({
    image: `https://picsum.photos/seed/casestudy${i}/600/400`,
    business: `Tech Startup ${i + 1}`,
    industry: 'SaaS',
    metrics: [
      { label: 'ROAS', value: `${(4.5 + i * 0.2).toFixed(1)}x` },
      { label: 'CTR', value: `${(2.1 + i * 0.1).toFixed(1)}%` },
      { label: 'CPA', value: `$${(25 - i * 0.5).toFixed(2)}` },
      { label: 'Conversion Rate', value: `${(5.5 + i * 0.3).toFixed(1)}%` },
    ],
    description: `A 'Before & After' transformation where we boosted lead generation by over 200% through optimized ad creatives and landing pages.`,
}));

export const PRICING_PLANS: Plan[] = [
  {
    name: 'Basic Plan',
    price: '99',
    duration: '10 Days',
    features: ['1 Ad Campaign (Meta or Google)', 'Basic AI Content Creation', 'Landing Page Optimization', 'Basic Tracking Setup', '3 AI Automations', 'Email Support'],
    isPopular: false,
  },
  {
    name: 'Growth Plan',
    price: '299',
    duration: 'Monthly',
    features: ['Multi-Platform Ads (Meta + Google)', 'AI-Powered Content Creation', 'AI Chatbot Setup', 'SEO Optimization', 'Weekly Reporting', '6 Automations', 'Email + Call Support'],
    isPopular: true,
  },
  {
    name: 'Premium Plan',
    price: '590',
    duration: 'Monthly',
    features: ['Advanced Multi-Channel Ads', 'AI Copywriting System', 'Custom AI App or Landing Page', 'Workflow Automation', 'SEO + Content Marketing', 'Conversion Rate Optimization', 'Dedicated Strategy Support'],
    isPopular: false,
  },
];

export const REVIEWS: Review[] = [
    { image: 'https://source.unsplash.com/100x100/?portrait,professional&sig=1', name: 'Sarah Johnson', company: 'Innovate Inc.', title: 'CEO', text: "Tofayel's strategies doubled our ROAS in just one month. His data-driven approach is a game-changer." },
    { image: 'https://source.unsplash.com/100x100/?portrait,business&sig=2', name: 'Michael Chen', company: 'Growth Solutions', title: 'Marketing Director', text: "The AI automation he implemented saved our team 10+ hours a week. Incredibly efficient and effective." },
    { image: 'https://source.unsplash.com/100x100/?portrait,woman&sig=3', name: 'Emily Rodriguez', company: 'E-com Emporium', title: 'Founder', text: "Our Google Ads performance was stagnant. Tofayel turned it around, and now it's our most profitable channel." },
    { image: 'https://source.unsplash.com/100x100/?portrait,man&sig=4', name: 'David Lee', company: 'SaaSify', title: 'Head of Growth', text: "The AI-generated content perfectly matched our brand voice and drove a 30% increase in engagement. Highly recommend." },
    { image: 'https://source.unsplash.com/100x100/?portrait,professional,woman&sig=5', name: 'Jessica Williams', company: 'Wellness Hub', title: 'Owner', text: "From SEO to Meta Ads, Tofayel provided a comprehensive strategy that delivered tangible results. A true expert." },
    { image: 'https://source.unsplash.com/100x100/?portrait,tech&sig=6', name: 'Chris Martinez', company: 'Tech Forward', title: 'CTO', text: "His insights into our campaign data were invaluable. We're now making much smarter marketing decisions." },
    { image: 'https://source.unsplash.com/100x100/?portrait,creative&sig=7', name: 'Amanda Brown', company: 'Creative Co.', title: 'Lead Designer', text: "The custom AI chatbot has improved our customer service and lead capture significantly. Fantastic work!" },
    { image: 'https://source.unsplash.com/100x100/?portrait,real-estate&sig=8', name: 'Kevin Thompson', company: 'NextGen Realty', title: 'Broker', text: "Tofayel's local SEO work put us on top of Google Maps. Our phones have never been busier." },
    { image: 'https://source.unsplash.com/100x100/?portrait,fashion&sig=9', name: 'Laura Davis', company: 'Fashionista Boutique', title: 'E-commerce Manager', text: "Our social media ad campaigns are finally profitable thanks to Tofayel's expert management and creative direction." },
    { image: 'https://source.unsplash.com/100x100/?portrait,finance&sig=10', name: 'Brian Scott', company: 'FinancePro', title: 'Financial Advisor', text: "Professional, knowledgeable, and results-oriented. Tofayel exceeded all our expectations." },
];

export const QUOTES: Quote[] = [
    { text: "Consistency beats talent when talent doesn’t stay consistent." },
    { text: "Don’t just run ads — run impact." },
    { text: "Every click tells a story. Every ad builds a brand." },
    { text: "AI isn’t the future. It’s the now." },
    { text: "The best marketing feels like magic — powered by strategy." },
    { text: "Your ad account is a goldmine, if optimized right." },
    { text: "Work smart, automate smarter." },
    { text: "From data to decisions — let’s grow with precision." },
    { text: "You don’t need more ads; you need better strategy." },
    { text: "Turn impressions into income." },
];

export const GALLERY_IMAGES: GalleryImage[] = Array.from({ length: 12 }, (_, i) => ({
    src: `https://picsum.photos/seed/gallery${i}/500/300`,
    alt: `Marketing Visual ${i + 1}`,
}));