
import React from 'react';

export const Footer = () => {
    return (
        <footer className="bg-gradient-to-t from-violet-900/50 to-black py-8">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} Tofayel Ahmed. All Rights Reserved.</p>
                <p className="text-sm mt-2">Performance Marketer & AI Automation Expert</p>
            </div>
        </footer>
    );
};
