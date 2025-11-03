
import React, { useState, useEffect, useCallback } from 'react';
import { Section } from './Section';
import { REVIEWS } from '../constants';

export const Reviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % REVIEWS.length);
    }, []);

    useEffect(() => {
        const interval = setInterval(nextReview, 5000);
        return () => clearInterval(interval);
    }, [nextReview]);

    const prevReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + REVIEWS.length) % REVIEWS.length);
    };

    return (
        <Section id="reviews" title="What Our Clients Say">
            <div className="relative max-w-3xl mx-auto">
                <div className="overflow-hidden relative h-80">
                    {REVIEWS.map((review, index) => (
                        <div
                            key={index}
                            className="absolute inset-0 transition-opacity duration-700 ease-in-out"
                            style={{ opacity: index === currentIndex ? 1 : 0 }}
                        >
                            <div className="flex flex-col items-center text-center p-8 bg-black/20 border border-violet-800 rounded-xl backdrop-blur-sm h-full">
                                <img src={review.image} alt={review.name} className="w-20 h-20 rounded-full mb-4 border-2 border-violet-400" />
                                <p className="text-lg italic text-gray-200 flex-grow">"{review.text}"</p>
                                <div className="mt-4">
                                    <p className="font-bold text-white">{review.name}</p>
                                    <p className="text-sm text-violet-300">{review.title}, {review.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={prevReview} className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextReview} className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
        </Section>
    );
};
