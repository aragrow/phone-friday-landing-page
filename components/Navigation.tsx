import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Button from '@/components/Button';

const navItems = [
  { name: 'Home', href: '/' }, 
  { name: 'Features', href: '/features' }, 
  { name: 'Request Info', href: '/requestinfo' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Affiliate Program', href: '/affiliate' },
  { name: 'Stripe', href: '/processstripepayment' }, 
];

export default function Navigation() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const getIsActive = (href: string) => {
    if (href === '/') {
      return router.pathname === '/';
    }
    return router.pathname.startsWith(href);
  };

  const activeStyle = "text-white font-semibold border-b-2 border-white";
  const defaultStyle = "text-gray-200 hover:text-white transition duration-150";

  return (
    <div className="bg-blue-600 w-full">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center">
        {/* Left: Logo (optional) */}
        <div className="text-xl font-extrabold text-white mr-6">Phone Friday</div>
        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-8 flex-1">
          {navItems.map((item, index) => {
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
        {/* Desktop Login Button */}
        <div className="hidden md:flex ml-auto">
          <Link href="/login">
            <Button
              className="
                bg-yellow-400
                hover:bg-yellow-500
                text-blue-900
                font-bold
                py-2
                px-6
                rounded-lg
                shadow
                transition
                duration-200
                text-base
              "
            >
              Login
            </Button>
          </Link>
        </div>
        {/* Hamburger menu button (mobile only) */}
        <button
          className="md:hidden ml-auto text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              // X Icon
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              // Hamburger icon
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="md:hidden">
          <div className="px-4 pb-4 pt-2 flex flex-col bg-blue-700 gap-3">
            {navItems.map((item, index) => {
              const isActive = getIsActive(item.href);
              return (
                <Link
                  key={index}
                  href={item.href}
                  className={
                    "block text-lg py-2 px-3 rounded " + 
                    (isActive ? "bg-blue-900 text-white font-semibold" : "text-gray-100 hover:bg-blue-800 transition duration-150")
                  }
                  onClick={() => setMenuOpen(false)} // close drawer on nav
                >
                  {item.name}
                </Link>
              );
            })}
            {/* Login Button (mobile) */}
            <Link href="/login">
              <Button
                className="
                  w-full
                  bg-yellow-400
                  hover:bg-yellow-500
                  text-blue-900
                  font-bold
                  py-2
                  px-6
                  rounded-lg
                  shadow
                  transition
                  duration-200
                  text-base
                  mt-4
                "
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
