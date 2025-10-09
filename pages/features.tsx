// app/pages/features
// .tsx (This content is intended for the /features route)
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Button from '@/components/Button'; // Assuming Button component is still available

// Testimonial data and the TestimonialCard component have been removed.

export default function FeaturesPage() {
  // Placeholder image URL for the woman on the phone
  const heroImageUrl = "images/tasha-kostyuk-bHR2emO4iL0-unsplash.webp";
  const heroDesc = "A bunch of different phones";

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      
      {/* Renders the logo and navigation bars */}
      <Header />

      {/* Main Content Area (Yellow Bar + Hero Section) */}
      <main className="max-w-7xl mx-auto relative px-0">
        
        {/* Yellow Left Bar - Absolute positioning to run along the left side of the content */}
        <div className="w-10 bg-yellow-400 absolute left-0 top-0 bottom-0 z-0 hidden sm:block"></div>
        
        {/* Content Container - uses ml-10 to account for the width of the yellow sidebar */}
        <div className="flex flex-col md:flex-row w-full relative z-10 sm:ml-10"> 
          
          {/* Left Hero Section (Text) */}
          <div className="md:w-1/2 p-6 md:p-10">
            
            {/* --- HEADER FOR FEATURES --- */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8">
              All the Business Phone Features You Need
            </h1>
            
            {/* Feature Bullet List */}
            <ul className="space-y-4 text-lg text-gray-800 dark:text-gray-200 list-none pl-0">
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">✓</span> **Professional Auto Attendant:** Greet callers with a custom message and direct them to the right person or department.
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">✓</span> **24/7 Virtual Receptionist:** Ensure calls are always answered, even when you're busy or closed.
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">✓</span> **Advanced Spam Filtering:** Block unwanted interruptions automatically.
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">✓</span> **Text Messaging (SMS):** Send and receive texts using your business number for better customer engagement.
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">✓</span> **Call Forwarding & Routing:** Easily manage calls across multiple devices or team members.
              </li>
            </ul>

            {/* Red 'Under Construction' Box */}
            <div className="mt-8 p-3 inline-block bg-red-100 border-2 border-red-500 text-red-700 font-semibold rounded-md shadow-md">
              THIS SITE IS STILL UNDER CONSTRUCTION!
            </div>
          </div>

          {/* Right Hero Section (Image) */}
          <div className="md:w-1/2 flex items-center justify-center p-4 pt-10">
            <div className="relative w-full max-w-lg overflow-hidden">
              <img 
                src={heroImageUrl} 
                alt={heroDesc}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Placeholder (Red bar at bottom) */}
      <footer className="w-full h-2 bg-red-600"></footer>
      
    </div>
  );
}
