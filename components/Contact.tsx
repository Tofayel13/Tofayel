
import React from 'react';
import { Section } from './Section';

export const Contact = () => {
    return (
        <Section id="contact" title="Let's Talk Growth" className="bg-gradient-to-tr from-blue-900/40 via-transparent to-transparent">
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white">Contact Information</h3>
                    <div className="space-y-4">
                        <p className="flex items-center"><span className="text-2xl mr-4">📞</span> <a href="tel:+8801747330645" className="hover:text-violet-300 transition-colors">+88 01747-330645</a></p>
                        <p className="flex items-center"><span className="text-2xl mr-4">📧</span> <a href="mailto:tofayelseo@gmail.com" className="hover:text-violet-300 transition-colors">tofayelseo@gmail.com</a></p>
                        <p className="flex items-center"><span className="text-2xl mr-4">📸</span> <a href="#" className="hover:text-violet-300 transition-colors">Instagram</a></p>
                        <p className="flex items-center"><span className="text-2xl mr-4">📘</span> <a href="#" className="hover:text-violet-300 transition-colors">Facebook</a></p>
                    </div>
                </div>
                <form className="space-y-6 p-8 bg-black/30 border border-violet-900/50 rounded-2xl shadow-2xl shadow-violet-900/20 backdrop-blur-sm">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-violet-200 mb-2">Name</label>
                        <input type="text" id="name" required className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-violet-200 mb-2">Email</label>
                        <input type="email" id="email" required className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    </div>
                     <div>
                        <label htmlFor="message" className="block text-sm font-medium text-violet-200 mb-2">Message</label>
                        <textarea id="message" rows={4} required className="w-full bg-black/40 border border-violet-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"></textarea>
                    </div>
                    <button type="submit" className="w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-violet-500/40 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/60 transform transition-all duration-300">
                        Let's Talk Growth 🚀
                    </button>
                </form>
            </div>
        </Section>
    );
};
