// pages/index.tsx
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Button from '@/components/Button'; // Assuming Button component is still available

// Data structure for the testimonials
const testimonialsData = [
  {
    title: 'Testimonial 1',
    content: 'A business phone number from Phone Friday makes your business sound more legitimate. Let us use your story and picture.',
  },
  {
    title: 'Testimonial 2',
    content: 'With customizable phone trees, and answering calls promptly 24x7, even when you are not available, Phone Friday makes a professional impression. Let us use your story and picture.',
  },
  {
    title: 'Testimonial 3',
    content: 'The Affiliate Program is cool. It doesn’t cost anything to get started collecting monthly commissions. Let us use your story and picture.',
  },
  {
    title: 'Replace Land Line',
    content: 'We replaced our old Land Line with a number from Phone Friday. We kept our old number so nobody had to update their records, and we’re saving about $15/month. It’s still our loyalty number at grocery stores, it allows us to keep our private cell-phone numbers private, and one number works for the whole family.',
  },
];

// Simple component for testimonial cards, styled to match the image
function TestimonialCard({ title, content }: { title: string; content: string }) {
  // Placeholder for the user profile image - using an emoji placeholder
  const imageUrl = "https://placehold.co/40x40/cccccc/333333?text=👤"; 
  
  return (
    <div className={`bg-blue-50 dark:bg-gray-800 p-4 border border-blue-200 dark:border-gray-700 rounded-lg flex flex-col h-full shadow-sm`}>
      <div className="flex items-start mb-3">
        <img 
          src={imageUrl} 
          alt={`Avatar for ${title}`} 
          className="w-10 h-10 rounded-full object-cover mr-3"
          // In the provided image, the pictures were small and circular next to the title
        />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300 flex-grow">{content}</p>
      {/* Footer to maintain visual consistency from the screenshot (a thin divider) */}
      <div className="h-1 bg-blue-200 mt-2 rounded-full"></div> 
    </div>
  );
}


export default function HomePage() {
  // Placeholder image URL for the woman on the phone
  const heroImageUrl = "images/jotform-2r8aoVfHLkA-unsplash.webp";
  const heroDescr = "Somebody Using an Iphone"

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      
      {/* Renders the logo and navigation bars */}
      <Header />

      {/* Main Content Area (Yellow Bar + Hero Section) */}
      <main className="max-w-7xl mx-auto relative px-0">
        
        {/* Yellow Left Bar - Absolute positioning to run along the left side of the content */}
        {/* The 'pl-4' pushes the yellow bar slightly right to account for mx-auto spacing on mobile, but maintains its effect. */}
        <div className="w-10 bg-yellow-400 absolute left-0 top-0 bottom-0 z-0 hidden sm:block"></div>
        
        {/* Content Container - uses ml-10 to account for the width of the yellow sidebar */}
        <div className="flex flex-col md:flex-row w-full relative z-10 sm:ml-10"> 
          
          {/* Left Hero Section (Text) */}
          <div className="md:w-1/2 p-6 md:p-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8">
              Get a Business Number <br/> from Phone Friday
            </h1>

            {/* Feature Bullet List */}
            <ul className="space-y-4 text-lg text-gray-800 dark:text-gray-200 list-none pl-0">
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">•</span> Make your business sound more professional
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">•</span> Never miss a call – even after hours
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">•</span> Stop interruptions from scam & Spam
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">•</span> Receive text messages to your business number
              </li>
              <li className="flex items-start">
                <span className="text-xl font-bold mr-3">•</span> Set up a Phone Tree for your business
              </li>
            </ul>

            {/* Red 'Under Construction' Box */}
            <div className="mt-8 p-3 inline-block bg-red-100 border-2 border-red-500 text-red-700 font-semibold rounded-md shadow-md">
              THIS SITE IS STILL UNDER CONSTRUCTION!
            </div>

            {/* NEW BUTTONS */}
            <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/requestinfo" passHref>
                    <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-200">
                        Request Information
                    </Button>
                </Link>
                <Link href="/bookdemo" passHref>
                    <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-200">
                        Book a Demo
                    </Button>
                </Link>
            </div>
            
          </div>

          {/* Right Hero Section (Image) */}
          <div className="md:w-1/2 flex items-center justify-center p-4 pt-10">
            <div className="relative w-full max-w-lg overflow-hidden">
              <img 
                src={heroImageUrl} 
                alt="{heroDescr}" 
                className="w-full h-auto object-cover"
              />
              {/* Optional: Add a subtle overlay/background behind the image if needed for depth */}
            </div>
          </div>
        </div>
      </main>

      {/* Testimonials Section */}
      <section className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 pt-8 pb-12 mt-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap -mx-2">
            {testimonialsData.map((data, index) => (
              // On desktop (md), divide into 4 columns (1/4 width each)
              <div key={index} className="px-2 mb-4 w-full sm:w-1/2 md:w-1/4">
                <TestimonialCard {...data} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Placeholder (Red bar at bottom) */}
      <footer className="w-full h-2 bg-red-600"></footer>
      
    </div>
  );
}
