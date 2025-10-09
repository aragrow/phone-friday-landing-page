// components/Header.tsx
import React from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation'; // Import the new Navigation component

export default function Header() {
  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        
        {/* Logo Section (Mocked with SVG/Text) */}
        {/* Wrap logo in Link to go to home page (/) */}
        <Link href="/" className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
            <svg className="w-6 h-6 mr-1 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828zM15 5l-2 2-7 7v-2l7-7 2-2 1 1z" clipRule="evenodd" fillRule="evenodd"></path>
            </svg>
            PHONE FRIDAY
        </Link>

        {/* Navigation Component - Handles both top and blue bars */}
        <Navigation />
      </div>

      {/* The blue feature bar is now rendered inside the Navigation component */}
      
    </header>
  );
};