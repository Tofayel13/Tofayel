
import React, { useState, useEffect } from 'react';
import { FloatingIcons } from './FloatingIcons';

const NavLinks = () => (
  <>
    <a href="#home" className="hover:text-violet-300 transition-colors">Home</a>
    <a href="#services" className="hover:text-violet-300 transition-colors">Services</a>
    <a href="#case-studies" className="hover:text-violet-300 transition-colors">Case Studies</a>
    <a href="#pricing" className="hover:text-violet-300 transition-colors">Pricing</a>
    <a href="#audit" className="hover:text-violet-300 transition-colors">Audit</a>
    <a href="#reviews" className="hover:text-violet-300 transition-colors">Reviews</a>
    <a href="#contact" className="hover:text-violet-300 transition-colors">Contact</a>
  </>
);

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header id="home" className="relative">
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/50 backdrop-blur-lg shadow-lg shadow-violet-500/10' : 'bg-transparent'}`}>
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#home" className="text-2xl font-bold text-white text-glow">Tofayel Ahmed</a>
                    <div className="hidden md:flex space-x-8 items-center">
                        <NavLinks />
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                            </svg>
                        </button>
                    </div>
                </div>
                {isMenuOpen && (
                    <div className="md:hidden bg-black/80 backdrop-blur-lg">
                        <div className="flex flex-col items-center space-y-4 py-4">
                           <NavLinks />
                        </div>
                    </div>
                )}
            </nav>

            <div className="min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-violet-800 via-violet-950 to-black relative overflow-hidden px-4">
                <div className="absolute inset-0 w-full h-full bg-black opacity-30"></div>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-blue-500/30 to-transparent animate-pulse-slow"></div>
                <FloatingIcons />

                <div className="relative z-10 space-y-6">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight text-glow animate-fade-in-down">
                        Transform Your Growth with AI + Ads
                    </h1>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto text-violet-200 animate-fade-in-up">
                        Data-Driven Performance Marketing & AI Automation to Scale Your Business Fast.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <a href="#audit" className="px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-violet-500/40 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/60 transform transition-all duration-300">
                            Get Your Free Audit & Strategy
                        </a>
                        <a href="#contact" className="px-8 py-4 bg-white/10 border border-violet-400/50 text-white font-semibold rounded-lg backdrop-blur-sm hover:bg-white/20 hover:border-violet-400 transform transition-all duration-300">
                            Chat with AI Assistant
                        </a>
                    </div>
                </div>
            </div>
             <style>{`
                @keyframes fade-in-down {
                    0% { opacity: 0; transform: translateY(-20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
             `}</style>
        </header>
    );
};
