import type React from 'react';

export interface Service {
  icon: React.ReactElement;
  title: string;
  description: string;
}

export interface CaseStudy {
  image: string;
  business: string;
  industry: string;
  metrics: { label: string; value: string }[];
  description: string;
}

export interface Plan {
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular: boolean;
}

export interface Review {
  image: string;
  name: string;
  company: string;
  title: string;
  text: string;
}

export interface Quote {
  text: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Message {
    author: 'user' | 'ai';
    text: string;
}