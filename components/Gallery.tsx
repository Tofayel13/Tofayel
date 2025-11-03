
import React from 'react';
import { Section } from './Section';
import { GALLERY_IMAGES } from '../constants';

export const Gallery = () => {
  return (
    <Section id="gallery" title="Marketing in Action">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {GALLERY_IMAGES.map((image, index) => (
          <div key={index} className="group relative aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all duration-300 shadow-lg">
            <img src={image.src} alt={image.alt} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </Section>
  );
};
