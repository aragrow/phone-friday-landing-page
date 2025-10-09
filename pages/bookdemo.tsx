// pages/requestdemo.tsx
import React, { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { CalendarIcon, ClockIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/solid';

const RequestDemoPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    planInterest: 'Small Business Plan',
    preferredDate: '',
    preferredTime: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real application, you would send formData to a scheduling API here.
    console.log('Demo Request Submitted:', formData);

    // Placeholder: Show submission success message
    setIsSubmitted(true);

    // Reset form after a delay
    setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
            name: '',
            email: '',
            company: '',
            planInterest: 'Small Business Plan',
            preferredDate: '',
            preferredTime: '',
        });
    }, 5000);
  };

  const demoDetails = [
    { icon: DevicePhoneMobileIcon, text: "See the web-based call management dashboard." },
    { icon: ClockIcon, text: "Customize your phone tree and greetings live." },
    { icon: CalendarIcon, text: "Get answers to specific questions about pricing and setup." }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Information Column (Left) */}
          <div className="lg:w-1/2">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 border-l-4 border-blue-600 pl-3">
              Book a Live Demo of Phone Friday
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Ready to see Phone Friday in action? Schedule a free, personalized demonstration with one of our specialists. We'll show you exactly how our service can make your business sound more professional, accessible, and organized.
            </p>

            <h2 className="text-2xl font-semibold text-yellow-600 dark:text-yellow-400 mb-4">What to Expect:</h2>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300 mb-8">
              {demoDetails.map((item, index) => (
                <li key={index} className="flex items-start">
                    <item.icon className="w-6 h-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-gray-800 border-l-4 border-blue-400 rounded-lg">
                <p className="font-semibold text-gray-800 dark:text-gray-200">
                    Demos are typically 30 minutes and are conducted via Google Meet or Zoom. We look forward to meeting you!
                </p>
            </div>
          </div>

          {/* Form Column (Right) */}
          <div className="lg:w-1/2">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-yellow-200 dark:border-yellow-900 sticky top-10">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Schedule Your Demo</h2>
              
              {isSubmitted && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg font-medium">
                  Success! Your demo request has been submitted. We will send a calendar invite shortly.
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
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Work Email</label>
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
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Company / Organization Name</label>
                  <input
                    type="text"
                    name="company"
                    id="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                
                <div>
                  <label htmlFor="planInterest" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Current Plan of Interest</label>
                  <select
                    name="planInterest"
                    id="planInterest"
                    value={formData.planInterest}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="Individual Plan">Individual Plan</option>
                    <option value="Small Business Plan">Small Business Plan</option>
                    <option value="Medium Business Plan">Medium Business Plan</option>
                    <option value="Just Exploring">Just Exploring</option>
                  </select>
                </div>

                <div className="flex space-x-4">
                  <div className="w-1/2">
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      id="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div className="w-1/2">
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Preferred Time</label>
                    <input
                      type="time"
                      name="preferredTime"
                      id="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>

                <Button type="submit" disabled={isSubmitted}>
                  {isSubmitted ? 'Request Submitted!' : 'Book My Demo'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RequestDemoPage;