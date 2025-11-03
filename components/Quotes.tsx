
import React, { useState, useEffect, useCallback } from 'react';
import { Section } from './Section';
import { QUOTES } from '../constants';

export const Quotes = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextQuote = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % QUOTES.length);
    }, []);

    useEffect(() => {
        const interval = setInterval(nextQuote, 4000);
        return () => clearInterval(interval);
    }, [nextQuote]);
    
    return (
        <Section id="quotes" title="" className="py-0 md:py-12">
            <div className="relative max-w-4xl mx-auto h-40 flex items-center justify-center text-center">
                 <div className="overflow-hidden relative w-full h-full">
                    {QUOTES.map((quote, index) => (
                        <div
                            key={index}
                            className="absolute inset-0 transition-opacity transform duration-1000 ease-in-out flex items-center justify-center"
                            style={{ 
                                opacity: index === currentIndex ? 1 : 0,
                                transform: `translateY(${index === currentIndex ? 0 : '10px'})`
                             }}
                        >
                           <p className="text-2xl md:text-3xl font-semibold italic text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400 px-4">
                                "{quote.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
