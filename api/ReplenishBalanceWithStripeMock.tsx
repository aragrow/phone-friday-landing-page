import React, { useState } from 'react';

// MOCKED payment statuses you want to simulate
const MOCK_RESPONSES = [
  { label: "Success", value: "success" },
  { label: "Card Error", value: "card_error" },
  { label: "Processing", value: "processing" },
  { label: "Generic Failure", value: "failure" }
];

const RESPONSE_MESSAGES = {
  success: "Payment successful! Your balance has been replenished.",
  card_error: "Your card was declined. Please use a different payment method.",
  processing: "Your payment is processing. You’ll be notified once it’s complete.",
  failure: "Something went wrong. Please try again later or contact support."
};

const ReplenishBalanceWithStripeMock: React.FC = () => {
  const [mockType, setMockType] = useState(MOCK_RESPONSES[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Simulate form submit and mocked response
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    // Mock a brief delay for UX realism
    setTimeout(() => {
      setIsLoading(false);
      setMessage(RESPONSE_MESSAGES[mockType as keyof typeof RESPONSE_MESSAGES]);
    }, 1200);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Mocked payment fields */}
        <div className="mb-4">
          <label htmlFor="mockType" className="block mb-2 font-semibold">Simulate:</label>
          <select
            id="mockType"
            className="p-2 rounded border"
            value={mockType}
            onChange={e => setMockType(e.target.value)}
            disabled={isLoading}
          >
            {MOCK_RESPONSES.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Simulated Payment Element Placeholder */}
        <div className="border rounded p-4 mb-4 bg-gray-50 text-gray-700">
          Stripe PaymentElement (mocked)
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="py-2 px-4 rounded bg-blue-600 text-white disabled:bg-blue-300"
        >
          {isLoading ? "Processing..." : "Pay & Replenish Balance"}
        </button>
      </form>

      {/* Mocked response message */}
      {message && (
        <div className={`mt-4 p-3 rounded font-medium ${
            mockType === "success"
              ? "bg-green-100 text-green-800 border border-green-400"
              : mockType === "card_error"
                ? "bg-yellow-100 text-yellow-800 border border-yellow-400"
                : mockType === "processing"
                  ? "bg-blue-100 text-blue-800 border border-blue-400"
                  : "bg-red-100 text-red-800 border border-red-400"
          }`}>
          {message}
          {mockType === "success" && (
            <div>
              <a href="/dashboard" className="font-bold underline ml-2">Go to dashboard</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReplenishBalanceWithStripeMock;
