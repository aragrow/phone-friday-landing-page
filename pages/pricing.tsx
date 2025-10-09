// pages/pricing.tsx
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header'; // Assuming Header component is available
import Button from '@/components/Button'; // Assuming Button component is available

// Data structure for a pricing plan
interface Plan {
  title: string;
  pricePerMonth: string;
  description: string;
  subText: string;
  details: string; // The text describing the structure (e.g., "A business is represented as a tree...")
  isBusinessPlan: boolean;
}

// Data for the three main plans
const pricingPlans: Plan[] = [
  {
    title: 'Individual Plan',
    pricePerMonth: '$10.00/month',
    description: 'for an individual account',
    subText: '(plus 2¢ per minute)',
    details: 'An individual account is for very small businesses (or even private individuals), such as a contractor who may use their cell phone for both business and personal purposes.',
    isBusinessPlan: false,
  },
  {
    title: 'Small Business Plan',
    pricePerMonth: '$50.00/month',
    description: 'for a small business account',
    subText: '(plus 2¢ per minute)',
    details: 'A Small business account allows multiple employees to be reached behind a single business telephone number. The caller is prompted to enter the extension of the person with whom they wish to speak. A small business is represented as a tree with a single "branch" at the top, and a "leaf" for each person in the phone tree.',
    isBusinessPlan: true,
  },
  {
    title: 'Medium Business Plan',
    pricePerMonth: '$100.00/month for each branch',
    description: 'for a medium company account',
    subText: '(plus 2¢ per minute)',
    details: 'A Medium business account allows larger companies (e.g., companies that may have one or more levels of departments) to represent their whole company in a phone tree. A medium business is represented as a tree with a single "branch" at the top, additional branches to represent departments, and a "leaf" for each person in the phone tree.',
    isBusinessPlan: true,
  },
];

// Component to render a single pricing card
const PricingCard: React.FC<Plan> = ({ title, pricePerMonth, description, subText, details, isBusinessPlan }) => {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 h-full transform transition duration-300 hover:shadow-2xl hover:scale-[1.02]">
      
      {/* Header and Price */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 rounded-t-lg">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{title}</h3>
        <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 leading-tight">{pricePerMonth}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{subText}</p>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-grow">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">{details}</p>

        {/* Pricing Summary */}
        <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-md text-sm text-gray-800">
            Pricing for {title} is **{pricePerMonth}** {isBusinessPlan ? 'for each branch' : ''}, plus approximately **2¢/minute** for calls processed by Phone Friday.
        </div>
      </div>

      {/* Footer and CTA */}
      <div className="p-6 pt-0">
        <Link href="/signup" passHref>
          <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 rounded-lg shadow-lg transition duration-200">
            Sign Up Now
          </Button>
        </Link>
      </div>
    </div>
  );
};


const AffiliateProgramSection: React.FC = () => (
    <section className="mt-12 p-8 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-yellow-300">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Want to get your Phone Friday business number for free?</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300">
            You can invite others to sign-up with Phone Friday. Whenever one of your friends or business associates signs up (after clicking a link that you send them, or a button on your social media page), you will earn **$4.00 credit** toward your Phone Friday account. If you invite just 3 new customers each month, that could more than pay for an Individual or Small Business account, or partially pay for a larger account. Find more details by reading about our <Link href="/affiliate" className="text-blue-600 hover:text-blue-500 font-semibold underline">Affiliate Program</Link>.
        </p>
    </section>
);


export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Intro Text */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Our Flexible Pricing Plans
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Your Business Number from Phone Friday may be for an Individual, or you might have a larger company with several employees and/or departments using a single Business Number. In this latter case, you'll want to set up a **Phone Tree** to easily route your customers to the correct department or individual. These concepts are illustrated with the following examples.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

        {/* Affiliate Program Callout */}
        <AffiliateProgramSection />

      </main>

      {/* Footer Placeholder (Red bar at bottom) */}
      <footer className="w-full h-2 bg-red-600 mt-12"></footer>
      
    </div>
  );
}
