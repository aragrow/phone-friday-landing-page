import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { InformationCircleIcon } from '@heroicons/react/24/solid';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_TEST_KEY');
const useMockStripe = process.env.NODE_ENV !== 'production';

const pricingOptions = [
  { label: 'Individual Plan', amount: 1000, description: '$10.00/month (plus 2¢ per minute)' },
  { label: 'Small Business Plan', amount: 5000, description: '$50.00/month (plus 2¢ per minute)' },
  { label: 'Medium Business Plan', amount: 10000, description: '$100.00/month/branch (plus 2¢ per minute)' },
];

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

async function mockCreatePaymentIntent({ amount, client_reference, plan }) {
  await new Promise(resolve => setTimeout(resolve, 700));
  // Stripe PaymentElement expects a clientSecret of this format, even when mocking
  return { clientSecret: 'pi_1234567890_secret_abcdefg' };
}

const PaymentForm = ({ useMock }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mockType, setMockType] = useState('success');
  const [isComplete, setIsComplete] = useState(false);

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
        setIsComplete(true);
      }, 900);
      return;
    }

    if (!stripe || !elements) {
      setMessage('Stripe is not ready.');
      setIsLoading(false);
      setIsComplete(true);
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
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className={`mt-3 p-3 rounded font-medium text-center ${
        message?.includes('successful')
          ? "bg-green-100 text-green-800 border border-green-400"
          : message?.includes('processing')
            ? "bg-blue-100 text-blue-800 border border-blue-400"
            : message?.includes('declined')
              ? "bg-yellow-100 text-yellow-800 border border-yellow-400"
              : "bg-red-100 text-red-800 border border-red-400"
      }`}>
        {message}
        {message && message.includes('successful') && (
          <div>
            <a href="/dashboard" className="font-bold underline ml-2">Go to dashboard</a>
          </div>
        )}
      </div>
    );
  }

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
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          font-bold
          py-3
          rounded-lg
          shadow-lg
          transition
          duration-200
          disabled:bg-blue-300
          disabled:text-gray-100
        "
      >
        {isLoading ? "Processing..." : "Pay & Replenish Balance"}
      </Button>
    </form>
  );
}; // CLOSES PaymentForm

const stripeContent = {
  title: "Replenish Your Phone Friday Balance",
  description: "Add funds to your Phone Friday account for your chosen plan: Individual, Small Business, or Medium Business. All transactions use secure Stripe payments.",
  offers: [
    "PCI-compliant payments, secure card storage.",
    "Fast replenishment – balance credited instantly upon success.",
    "Major credit/debit cards supported.",
    "Transparent pricing per your selected plan.",
    "Automatic receipts for your records."
  ],
  support: [
    "Questions? Email billing@phonefriday.com.",
    "Call us at 425-585-2121 (billing extension) during business hours.",
    "All transactions shown in your user dashboard."
  ]
};

const ProcessStripePaymentPage = () => {
  const [selectedPlan, setSelectedPlan] = useState(pricingOptions[0]);
  const [clientSecret, setClientSecret] = useState(null);
  const [stripeError, setStripeError] = useState(null);

  useEffect(() => {
    const fetchClientSecret = async () => {
      const clientId = getClientId();
      let data;
      if (useMockStripe) {
        data = await mockCreatePaymentIntent({
          amount: selectedPlan.amount,
          client_reference: clientId,
          plan: selectedPlan.label
        });
      } else {
        const res = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: selectedPlan.amount,
            client_reference: clientId,
            plan: selectedPlan.label
          })
        });
        data = await res.json();
      }
      if (data.clientSecret) setClientSecret(data.clientSecret);
      else setStripeError(data.error || 'Failed to create payment intent.');
    };
    fetchClientSecret();
  }, [selectedPlan]);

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
            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Plan Pricing:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {pricingOptions.map((p, idx) => (
                <li key={p.label} className="flex items-start">
                  <InformationCircleIcon className="w-5 h-5 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                  <span>
                    <span className="font-bold">{p.label}</span>: {p.description}
                  </span>
                </li>
              ))}
            </ul>
            <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">Stripe Benefits & Support:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8 pl-4">
              {stripeContent.offers.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 pl-4">
              {stripeContent.support.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          {/* Payment Column (Right) */}
          <div className="lg:w-1/2">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-blue-200 dark:border-blue-900 sticky top-10">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Payment Form</h2>
              {/* Plan selector */}
              <div className="mb-4">
                <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">Pick your plan:</label>
                <select
                  value={selectedPlan.label}
                  onChange={e => setSelectedPlan(pricingOptions.find(p => p.label === e.target.value))}
                  className="w-full p-2 rounded border"
                  disabled={clientSecret === null}
                >
                  {pricingOptions.map(opt => (
                    <option key={opt.label} value={opt.label}>{opt.label} — {opt.description}</option>
                  ))}
                </select>
                <div className="mt-2 text-gray-500 dark:text-gray-400">{selectedPlan.description}</div>
              </div>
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