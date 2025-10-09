// pages/affiliate.tsx
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header'; // Assuming Header component is available
import { CheckCircleIcon, UsersIcon, GlobeAltIcon } from '@heroicons/react/24/solid'; // Using Heroicons for styling

// Component for displaying features/details in a list
const FeatureListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start mb-3">
        <CheckCircleIcon className="w-5 h-5 text-blue-500 mr-2 mt-1 flex-shrink-0" />
        <span className="text-gray-700 dark:text-gray-300 text-base">{children}</span>
    </li>
);

// Component for the main Affiliate Program content
const AffiliateProgramPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                
                {/* Title and Introduction */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                        Phone Friday's Affiliate Program
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto">
                        Our Affiliate Program allows **Partners to prosper as Phone Friday prospers**. We offer two tiers of involvement: Referrer (for simple credits) and Partner (for long-term monthly commissions).
                    </p>
                    <p className="mt-4 text-sm font-semibold text-gray-500 dark:text-gray-400">
                        Normal Phone Friday prices: $10.00/month, plus approximately 2¢/connectedMinute. <br/>
                        Note: In the case of more complex phone trees, the price is $10.00/month/branch.
                    </p>
                </div>
                
                {/* Construction Notice - Highly Visible */}
                <div className="text-center mb-10 p-4 bg-red-100 border-2 border-red-500 text-red-700 font-semibold rounded-lg shadow-md max-w-md mx-auto">
                    THIS SITE IS STILL UNDER CONSTRUCTION!
                </div>


                {/* Referrer and Partner Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    
                    {/* Referrer Section */}
                    <div className="bg-blue-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-blue-200 dark:border-blue-700">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                            <UsersIcon className="w-8 h-8 text-blue-600 mr-3" />
                            Referrer Program
                        </h2>
                        <ul className="space-y-4">
                            <FeatureListItem>
                                Anyone with a PF account can be a "Referrer."
                            </FeatureListItem>
                            <FeatureListItem>
                                The Referrer of a new customer gets **$4.00 (one time)** credited to their PF account. There is no "cash out" capability; this credit is only good toward PF services.
                            </FeatureListItem>
                            <FeatureListItem>
                                Somebody who refers just 3 new customers/month could more than pay for their Individual or Small Business account, or partially pay for a larger account.
                            </FeatureListItem>
                            <FeatureListItem>
                                The customer's Referrer information is retained, so a Referrer's aggregation of customers can grow forever. If that Referrer later decides to become a full **Partner**, all customers previously in that Referrer's aggregation will continue in that new Partner's aggregation, and will result in monthly commissions for the Partner.
                            </FeatureListItem>
                        </ul>
                        <div className="mt-8">
                            {/* FIX: Removed <a> tag and passHref, styling is now directly on Link */}
                            <Link 
                                href="/signup" 
                                className="text-blue-600 hover:text-blue-700 font-semibold underline text-sm"
                            >
                                Sign Up to Start Referring
                            </Link>
                        </div>
                    </div>

                    {/* Partner Section */}
                    <div className="bg-green-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-green-200 dark:border-green-700">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                            <GlobeAltIcon className="w-8 h-8 text-green-600 mr-3" />
                            Partner Program
                        </h2>
                        <ul className="space-y-4">
                            <FeatureListItem>
                                PF Partners must be approved by PF; additional information must be maintained for each.
                            </FeatureListItem>
                            <FeatureListItem>
                                Set a **Threshold amount** to leave in your account, each month, any amount over this value gets transferred to the Partner's bank account.
                            </FeatureListItem>
                            <FeatureListItem>
                                Partner's bank account information is required to enable **ACH transfers** into their account.
                            </FeatureListItem>
                            <FeatureListItem>
                                Partners earn **$4.00/month** for each active (paying) customer in the Partner's aggregation. New customer acquired any time in the previous 30 days are considered an active customer.
                            </FeatureListItem>
                            <FeatureListItem>
                                If a customer has a more complex phone tree with multiple branches, the referring Partner earns **$4.00/month for each branch**.
                            </FeatureListItem>
                            <FeatureListItem>
                                Partners **DO NOT** earn a separate $4.00 Referrer fee (this is replaced by Partner compensation).
                            </FeatureListItem>
                            <FeatureListItem>
                                Although becoming a PF Partner is free, Partners must renew the partnership each year at a cost of **$10.00**. This is intended to terminate inactive partnerships (e.g., deceased partners).
                            </FeatureListItem>
                            <FeatureListItem>
                                If a Partner fails to renew, their aggregation of customers gets deleted. They can then start to re-build their aggregation as a standard **Referrer**. (They must also re-apply to again Become a PF Partner).
                            </FeatureListItem>
                        </ul>
                        <div className="mt-8">
                            {/* FIX: Removed <a> tag and passHref, styling is now directly on Link */}
                            <Link 
                                href="/partner-application" 
                                className="text-green-600 hover:text-green-700 font-semibold underline text-sm"
                            >
                                Apply to Become a Partner
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Link Details */}
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Sharing Your Affiliate Link</h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Phone Friday will provide a link (e.g., `https://phonefriday.com/?affiliate=nnnnnnnnn`) where a Referrer or Partner can include their PF-registered number.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                        Referrers/Partners can include this link on their websites, email campaigns, or other marketing material. Clicking this link brings a user to Phone Friday's purchase site with Affiliate pre-populated.
                    </p>
                </div>
                
            </main>

            {/* Footer Placeholder (Red bar at bottom) */}
            <footer className="w-full h-2 bg-red-600 mt-12"></footer>
        </div>
    );
};

export default AffiliateProgramPage;
