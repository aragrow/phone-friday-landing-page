import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { InformationCircleIcon } from '@heroicons/react/24/solid';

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
      <Button
        type="submit"
        disabled={isLoading || (!useMock && !stripe)}
      >
        {isLoading ? "Processing..." : "Pay & Replenish Balance"}
      </Button>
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
}; // <-- CLOSING BLOCK FOR PaymentForm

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

const ProcessStripePaymentPage = () => {
  const [clientSecret, setClientSecret] = useState(null);
  const [stripeError, setStripeError] = useState(null);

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
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Information Column (Left) */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-l-4 border-yellow-500 pl-3">
              {stripeContent.title}
            </h1>
            <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              {stripeContent.description}
            </p>
            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Why Stripe?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {stripeContent.offers.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <InformationCircleIcon className="w-5 h-5 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Payment & Support:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {stripeContent.support.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          {/* Payment Column (Right) */}
          <div className="lg:w-1/2">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-blue-200 dark:border-blue-900 sticky top-10">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Payment Form</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Please fill out the form below to top up your balance securely using Stripe.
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
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProcessStripePaymentPage;