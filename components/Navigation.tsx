// components/Navigation.tsx
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Button from '@/components/Button';

// Simple data structure for navigation links
const navItems = [
  // NOTE: index.tsx corresponds to the root path '/'.
  { name: 'Home', href: '/' }, 
  { name: 'Features', href: '/features' }, 
  { name: 'Request Info', href: '/requestinfo' }, // New page link
  { name: 'Pricing', href: '/pricing' },
  { name: 'Affiliate Program', href: '/affiliate' },
  { name: 'Customer Service', href: '/customer-service' }, 
];

/**
 * Renders ONLY the Blue Feature Bar for the Header.
 * Uses useRouter to highlight the currently active page.
 */
export default function Navigation() {
  const router = useRouter();

  const getIsActive = (href: string) => {
    // Special handling for the root route '/'
    if (href === '/') {
        // If the path is exactly '/'
        return router.pathname === '/';
    }
    // Check if the current path starts with the link's href (useful for nested routes)
    // Ensures '/customer-service' matches /customer-service/details, etc.
    return router.pathname.startsWith(href);
  };

  const activeStyle = "text-white font-semibold border-b-2 border-white";
  const defaultStyle = "text-gray-200 hover:text-white transition duration-150";

  return (
    // Blue Feature Bar (Main Navigation)
    <div className="bg-blue-600 w-full">
      <div className="max-w-7xl mx-auto flex space-x-8 px-4 py-2">
        {navItems.map((item, index) => {
          // Exclude the 'Book a Demo' link if it were here, but we already removed it in the last version.
          const isActive = getIsActive(item.href);
          return (
            <Link 
              key={index} 
              href={item.href} 
              className={isActive ? activeStyle : defaultStyle}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}