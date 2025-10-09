// pages/requestinfo.tsx
import React, { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { InformationCircleIcon } from '@heroicons/react/24/solid';

const RequestInfoPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Individual Plan',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real application, you would send formData to a server endpoint here.
    console.log('Request Information Submitted:', formData);

    // Placeholder: Show submission success message
    setIsSubmitted(true);

    // Reset form after a delay if needed
    setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
            name: '',
            email: '',
            phone: '',
            plan: 'Individual Plan',
            message: '',
        });
    }, 5000);
  };

  const infoContent = {
    title: "Request Information About Phone Friday",
    description: "Thank you for your interest in Phone Friday, the professional business phone number service designed to make your business sound more legitimate and accessible. Whether you are an individual, a small business, or a medium-sized company, Phone Friday offers flexible plans with customizable phone trees, 24/7 call answering, and easy web-based management.",
    offers: [
        "A dedicated business phone number with options to port your existing number.",
        "Customizable phone trees to route calls to the right person or department.",
        "Computer-generated male or female voices for call answering.",
        "SMS/MMS forwarding to your email.",
        "Transparent pricing: $10/month per branch plus approximately 2¢ per minute.",
        "Affiliate program to earn credits by referring others.",
        "Easy login with just your email—no password needed.",
    ],
    plans: [
        "Individual Plan: Perfect for contractors or solo entrepreneurs.",
        "Small Business Plan: Multiple employees reachable behind one number with extensions.",
        "Medium Business Plan: Complex phone trees for larger companies with departments.",
    ],
    support: [
        "Email support at support@phonefriday.com (available starting March 2024).",
        "Phone support at 425-585-2121 (extension for Support), available during business hours.",
        "Public Discord server for community support.",
        "Online meetings via Zoom or Google Meet during business hours.",
    ]
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Information Column (Left) */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-l-4 border-yellow-500 pl-3">
              {infoContent.title}
            </h1>
            <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              {infoContent.description}
            </p>

            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">What Phone Friday Offers:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {infoContent.offers.map((item, index) => (
                <li key={index} className="flex items-start">
                    <InformationCircleIcon className="w-5 h-5 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Plans Available:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {infoContent.plans.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Support and Contact:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {infoContent.support.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </div>

          {/* Form Column (Right) */}
          <div className="lg:w-1/2">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-blue-200 dark:border-blue-900 sticky top-10">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Interested?</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Please fill out the form below to request more information or to get started with Phone Friday. Our team will get back to you promptly.
              </p>

              {isSubmitted && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg font-medium">
                  Thank you! Your request has been submitted. We will contact you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                
                <div>
                  <label htmlFor="plan" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Interested Plan</label>
                  <select
                    name="plan"
                    id="plan"
                    value={formData.plan}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="Individual Plan">Individual Plan</option>
                    <option value="Small Business Plan">Small Business Plan</option>
                    <option value="Medium Business Plan">Medium Business Plan</option>
                    <option value="Affiliate Program">Affiliate Program</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Message (Optional)</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  ></textarea>
                </div>

                <Button type="submit" disabled={isSubmitted}>
                  {isSubmitted ? 'Request Sent!' : 'Submit Request'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RequestInfoPage;
