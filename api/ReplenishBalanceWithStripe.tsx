import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import React, { useState, useEffect } from 'react';

const stripePromise = loadStripe('pk_test_REPLACE_WITH_YOUR_PUBLISHABLE_KEY');

const ReplenishBalanceWithStripe: React.FC<{ clientSecret: string }> = ({ clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);
    const { error } = await stripe.confirmPayment({ elements, confirmParams: {}, redirect: 'if_required' });
    if (error) setMessage(error.message || 'Payment failed.');
    else setMessage('Payment successful!');
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button type="submit" disabled={isLoading || !stripe}>
        {isLoading ? "Processing..." : "Pay"}
      </button>
      {message && <div>{message}</div>}
    </form>
  );
};

export default ReplenishBalanceWithStripe;