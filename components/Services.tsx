
import React from 'react';
import { Section } from './Section';
import { SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="group relative p-8 bg-black/20 border border-violet-800 rounded-xl backdrop-blur-sm overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-600/40">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">
            {service.icon}
            <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
            <p className="text-violet-200 mb-4">{service.description}</p>
            <a href="#" className="font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                Learn More &rarr;
            </a>
        </div>
    </div>
);

export const Services = () => (
    <Section id="services" title="Services That Scale Profit — Powered by AI + Ads">
        <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
                <ServiceCard key={index} service={service} />
            ))}
        </div>
    </Section>
);
