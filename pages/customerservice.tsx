// pages/CustomerService.tsx
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header'; // Assuming Header component is available
import { EnvelopeIcon, PhoneIcon, ChatBubbleBottomCenterTextIcon, CalendarDaysIcon } from '@heroicons/react/24/solid';

// Data structure for the support methods
const supportMethods = [
  {
    icon: EnvelopeIcon,
    title: 'Via email to support@phonefriday.com',
    details: 'Available beginning in March 2024.',
  },
  {
    icon: PhoneIcon,
    title: 'Via telephone at 425-585-2121, extension for Support.',
    details: 'While you can leave a message any time, Support professionals will be available during normal business hours (M-F 8:00am to 4:00pm Pacific time). Available beginning in March 2024.',
  },
  {
    icon: ChatBubbleBottomCenterTextIcon,
    title: (
        <>
            Via our public Discord server at this 
            <Link href="https://discord.gg/your-link-here" className="text-blue-600 hover:text-blue-500 font-semibold underline ml-1">link</Link>.
        </>
    ),
    details: 'While you can leave a message any time, Support professionals will be available to respond to your messages during normal business hours (M-F 8:00am to 4:00pm Pacific time). Available beginning several months after March 2024.',
  },
  {
    icon: CalendarDaysIcon,
    title: 'Via an on-line meeting (e.g., Zoom or Google Meet?)',
    details: 'Will run during normal business hours (M-F 8:00am to 4:00pm Pacific time). Available beginning several months after March 2024.',
  },
];

// Component for a single support card
const SupportCard: React.FC<{ icon: React.ElementType; title: React.ReactNode; details: string }> = ({ icon: Icon, title, details }) => (
    <div className="flex items-start p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <Icon className="w-8 h-8 text-yellow-500 flex-shrink-0 mt-1 mr-4" />
        <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">{details}</p>
        </div>
    </div>
);

export default function CustomerServicePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Title and Introduction */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Phone Friday Customer Support
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Phone Friday wants to help you succeed. We provide the following ways to get support:
          </p>
        </div>

        {/* Support Methods Grid */}
        <div className="grid grid-cols-1 gap-8">
          {supportMethods.map((method, index) => (
            <SupportCard 
              key={index} 
              icon={method.icon}
              title={method.title}
              details={method.details}
            />
          ))}
        </div>

        {/* Construction Notice - Highly Visible */}
        <div className="text-center mt-12 p-4 bg-red-100 border-2 border-red-500 text-red-700 font-semibold rounded-lg shadow-md max-w-md mx-auto">
            THIS SITE IS STILL UNDER CONSTRUCTION!
        </div>

      </main>

      {/* Footer Placeholder (Red bar at bottom) */}
      <footer className="w-full h-2 bg-red-600 mt-12"></footer>
      
    </div>
  );
}
