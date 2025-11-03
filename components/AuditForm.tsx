
import React, { useState } from 'react';
import { Section } from './Section';

export const AuditForm = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };
    
    return (
        <Section id="audit" title="Get a Free Website Audit + Strategy Plan">
            <div className="max-w-2xl mx-auto p-8 bg-black/30 border border-blue-900/50 rounded-2xl shadow-2xl shadow-blue-900/20 backdrop-blur-sm">
                {submitted ? (
                     <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                        <p className="text-violet-200">Your personalized strategy will be sent to your email shortly. We're excited to help you grow!</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="businessName" className="block text-sm font-medium text-violet-200 mb-2">Business Name</label>
                                <input type="text" id="businessName" required className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                            </div>
                            <div>
                                <label htmlFor="websiteUrl" className="block text-sm font-medium text-violet-200 mb-2">Website URL</label>
                                <input type="url" id="websiteUrl" required className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="industry" className="block text-sm font-medium text-violet-200 mb-2">Industry</label>
                                <input type="text" id="industry" className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                            </div>
                             <div>
                                <label htmlFor="businessSize" className="block text-sm font-medium text-violet-200 mb-2">Business Size</label>
                                <select id="businessSize" className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                                    <option>1-10 employees</option>
                                    <option>11-50 employees</option>
                                    <option>51-200 employees</option>
                                    <option>200+ employees</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="goals" className="block text-sm font-medium text-violet-200 mb-2">What are your primary goals?</label>
                            <textarea id="goals" rows={4} className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"></textarea>
                        </div>
                        <div>
                           <button type="submit" className="w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-violet-500/40 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/60 transform transition-all duration-300">
                                Get My Free Plan
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </Section>
    );
};
