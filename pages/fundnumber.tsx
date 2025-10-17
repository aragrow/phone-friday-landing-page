import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { InformationCircleIcon } from '@heroicons/react/24/solid';
import { getSessionUser } from './login';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_TEST_KEY');
const useMockStripe = process.env.NODE_ENV !== 'production';

function getClientId() {
  try {
    if (typeof document !== 'undefined') {
      const match = document.cookie.match(/(?:^|; )clientId=([^;]*)/);
      return match ? decodeURIComponent(match[1]) : '123';
    }
    return '123';
  } catch {
    return '123';
  }
}

async function mockCreatePaymentIntent({ amount, client_reference }) {
  await new Promise(resolve => setTimeout(resolve, 700));
  return { clientSecret: 'pi_mock1234_secret_mockabc123' };
}

const navLinks = [
  { name: "Profile", href: "#" },
  { name: "Settings", href: "#" },
  { name: "Replenish Balance", href: "/fundnumber" },
  { name: "Call Logs", href: "#" },
  { name: "Support", href: "#" }
];

const stripeContent = {
  title: "Replenish Your Phone Friday Balance",
  description: "Use the secure payment form to add funds to your Phone Friday account. We use Stripe for hassle-free and secure processing. Whether you're an individual, small business, or managing multiple lines, topping up takes just a minute.",
  offers: [
    "PCI-compliant payments and secure card storage.",
    "Fast replenishment – usually available instantly upon success.",
    "All major credit/debit cards supported.",
    "View updated balance anytime in your dashboard.",
    "Clear errors with retry guidance for failed payments.",
    "Automatic receipts for your records."
  ],
  support: [
    "Email billing@phonefriday.com for payment questions.",
    "Call us at 425-585-2121 (billing extension) during business hours.",
    "Dedicated Stripe transaction support if your payment fails.",
    "All transactions listed in your user dashboard."
  ]
};

const PaymentForm = ({ useMock }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mockType, setMockType] = useState('success');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setIsLoading(true);

    if (useMock) {
      setTimeout(() => {
        setIsLoading(false);
        if (mockType === 'success') setMessage('Payment successful! Balance replenished.');
        else if (mockType === 'card_error') setMessage('Card was declined. Please use another.');
        else if (mockType === 'processing') setMessage('Payment is processing, you’ll be notified soon.');
        else setMessage('Payment failed. Try again later.');
      }, 900);
      return;
    }

    if (!stripe || !elements) {
      setMessage('Stripe is not ready.');
      setIsLoading(false);
      return;
    }
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {},
      redirect: 'if_required',
    });
    if (error) setMessage(error.message || 'Payment failed.');
    else if (paymentIntent?.status === 'succeeded') setMessage('Payment successful! Balance replenished.');
    else setMessage('Payment could not be confirmed. Please try again.');
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mt-2">
      {useMock && (
        <div className="mb-3">
          <label htmlFor="mockType" className="block mb-1 font-semibold">Simulate Stripe outcome:</label>
          <select
            id="mockType"
            className="p-2 rounded border"
            value={mockType}
            onChange={e => setMockType(e.target.value)}
            disabled={isLoading}
          >
            <option value="success">Success</option>
            <option value="card_error">Card Error</option>
            <option value="processing">Processing</option>
            <option value="failure">Generic Failure</option>
          </select>
        </div>
      )}
      {useMock ? (
        <div className="mb-4 border p-4 rounded bg-gray-50 text-gray-700">
          <label className="block font-semibold mb-2 text-sm text-gray-600">Stripe PaymentElement (Preview)</label>
          <div className="space-y-3">
            <div>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 text-gray-700"
                placeholder="Card Number"
                disabled
                readOnly
              />
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                className="w-1/2 px-3 py-2 border border-gray-300 rounded bg-gray-100 text-gray-700"
                placeholder="MM/YY"
                disabled
                readOnly
              />
              <input
                type="text"
                className="w-1/2 px-3 py-2 border border-gray-300 rounded bg-gray-100 text-gray-700"
                placeholder="CVC"
                disabled
                readOnly
              />
            </div>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 text-gray-700"
              placeholder="ZIP / Postal"
              disabled
              readOnly
            />
            <div className="mt-2 text-xs text-gray-400">This is a preview of Stripe’s embedded payment form.</div>
          </div>
        </div>
      ) : (
        <PaymentElement />
      )}
      <button
        type="submit"
        disabled={isLoading || (!useMock && !stripe)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg transition duration-200"
      >
        {isLoading ? "Processing..." : "Pay & Replenish Balance"}
      </button>
      {message && (
        <div className={`mt-3 p-3 rounded font-medium ${
          message.includes('successful')
            ? "bg-green-100 text-green-800 border border-green-400"
            : message.includes('processing')
              ? "bg-blue-100 text-blue-800 border border-blue-400"
              : message.includes('declined')
                ? "bg-yellow-100 text-yellow-800 border border-yellow-400"
                : "bg-red-100 text-red-800 border border-red-400"
        }`}>
          {message}
          {message.includes('successful') && (
            <div>
              <a href="/dashboard" className="font-bold underline ml-2">Go to dashboard</a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}; // End PaymentForm

const FundNumberPage = () => {
  const router = useRouter();
  const [clientSecret, setClientSecret] = useState(null);
  const [stripeError, setStripeError] = useState(null);

  // Pull query parameters from URL
  const numberToFund = router.query.number as string || '';
  const clientParam = router.query.client as string || '';

  // AUTH GUARD
  useEffect(() => {
    const user = getSessionUser();
    if (!user) {
      router.replace('/login');
    }
  }, [router]);

  useEffect(() => {
    const fetchClientSecret = async () => {
      const clientId = getClientId();
      let data;
      if (useMockStripe) {
        data = await mockCreatePaymentIntent({ amount: 1000, client_reference: clientId });
      } else {
        const res = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: 1000, client_reference: clientId })
        });
        data = await res.json();
      }
      if (data.clientSecret) setClientSecret(data.clientSecret);
      else setStripeError(data.error || 'Failed to create payment intent.');
    };
    fetchClientSecret();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVIGATION BAR */}
      <nav className="bg-blue-700 h-16 px-4 md:px-10 flex items-center justify-between shadow relative">
        <div className="flex items-center">
          <span className="mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 60 48" fill="none">
              <g>
                <rect x="2" y="6" width="36" height="36" rx="9" fill="#2563eb"/>
                <rect x="9" y="13" width="22" height="22" rx="5" fill="#fff"/>
                <path d="M17 28 a4 4 0 0 0 8 0" stroke="#2563eb" strokeWidth="2.5" fill="none" />
                <rect x="14" y="18" width="4" height="2" rx="1" fill="#82aaff"/>
                <rect x="24" y="18" width="4" height="2" rx="1" fill="#82aaff"/>
                <rect x="18" y="21" width="8" height="2.1" rx="1" fill="#2563eb" />
                <circle cx="31" cy="12" r="2" fill="#facc15" />
              </g>
            </svg>
          </span>
          <span className="font-bold text-xl md:text-2xl text-white tracking-wide">Phone </span>
          <span className="font-bold text-xl md:text-2xl" style={{ color: '#facc15', marginLeft: 3 }}>Friday</span>
        </div>
        <div className="hidden md:flex gap-6 ml-10 flex-1">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-yellow-300 font-semibold cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
      {/* Main content */}
      <main className="max-w-4xl mx-auto mt-12 px-4 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-blue-700">{stripeContent.title}</h2>
        <div className="mb-8 text-gray-600 max-w-2xl text-center">{stripeContent.description}</div>
        <div className="w-full max-w-xl bg-white border rounded shadow p-8">
          {/* Show funded number and client param */}
          <h3 className="text-lg font-semibold mb-3 text-blue-700">
            Fund Number: <span className="font-mono text-gray-700">{numberToFund}</span>
          </h3>
          <p className="text-gray-500 mb-2">
            Client: <span className="font-mono text-blue-800">{clientParam}</span>
          </p>
          <p className="text-gray-500 mb-4">
            Fill out the form below to securely add money to your number with Stripe.
          </p>
          {stripeError && (
            <div className="mb-3 bg-red-100 border border-red-400 text-red-700 p-2 rounded">{stripeError}</div>
          )}
          {clientSecret && (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <PaymentForm useMock={useMockStripe} />
            </Elements>
          )}
        </div>
        <div className="mt-8 max-w-2xl">
          <h3 className="text-md font-bold mb-2 text-blue-700">Why Stripe?</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-600 mb-4 pl-4">
            {stripeContent.offers.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <InformationCircleIcon className="w-4 h-4 text-yellow-500 mr-1 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <h3 className="text-md font-bold mb-2 text-blue-700">Payment & Support</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-600 pl-4">
            {stripeContent.support.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default FundNumberPage;