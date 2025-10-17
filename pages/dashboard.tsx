import React, { useEffect, useState } from 'react';
import AuthorizedLayout from '../components/backend/AuthorizedLayout';
import { FaCreditCard, FaExchangeAlt } from "react-icons/fa"

// Dashboard-specific utility
function getBalanceColor(amount: number) {
  if (amount < 5) return "bg-red-700 text-white border-red-900";
  if (amount < 15) return "bg-yellow-300 text-gray-900 border-yellow-500";
  return "bg-green-600 text-white border-green-900";
}

export default function DashboardPage() {
  const [businessNumbers, setBusinessNumbers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    // Get session one time after mount
    import('./login').then(({ getSessionUser }) => {
      setSession(getSessionUser());
    });
  }, []);

  useEffect(() => {
    async function fetchNumbers() {
      setLoading(true);
      setFetchError(null);
      try {
        const res = await fetch('/api/dashboard');
        if (!res.ok) throw new Error('Failed to load data');
        const data = await res.json();
        setBusinessNumbers(data);
      } catch (err: any) {
        setBusinessNumbers([]);
        setFetchError(err?.message || 'Error fetching numbers');
      }
      setLoading(false);
    }
    fetchNumbers();
  }, []);

  if (!session) return null;

  const sortedNumbers = [...businessNumbers].sort((a, b) => a.balance - b.balance);

  // Color legend for accessibility
  const balanceLegend = [
    { color: "bg-red-700 border-red-900", label: "< $5 Low", text: "text-white" },
    { color: "bg-yellow-300 border-yellow-500", label: "< $15 Moderate", text: "text-gray-900" },
    { color: "bg-green-600 border-green-900", label: "≥ $15 Healthy", text: "text-white" }
  ];

  // Native Next.js navigation—for Fund Number page and Transfer Money stub
  const handleFundNumber = (number: string) => {
    window.location.href = `/fundnumber?client=${encodeURIComponent(session.email)}&number=${encodeURIComponent(number)}`;
  };
  const handleTransferMoney = (number: string) => {
    alert(`Transfer money from ${number}`);
  };

  return (
    <AuthorizedLayout>
      <main className="max-w-4xl mx-auto pt-8 px-4">
        {/* Client info and color legend */}
        <section className="mb-8 rounded-xl bg-white/80 shadow-lg border border-gray-100 p-7 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Welcome, {session.name}</h1>
            <p className="text-base text-gray-600">Client Email:&nbsp;
              <span className="font-mono bg-blue-50 text-blue-700 rounded px-2 py-1">{session.email}</span>
            </p>
          </div>
          <div className="flex gap-4 mt-2 md:mt-0">
            {balanceLegend.map(l => (
              <span
                key={l.label}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border font-semibold text-xs md:text-sm ${l.color} ${l.text}`}
                aria-label={l.label}
              >
                {l.label}
              </span>
            ))}
          </div>
        </section>

        <h2 className="text-xl font-semibold mb-3 text-blue-700">Your Business Numbers</h2>
        <div className="overflow-x-auto">
          <div className="rounded-2xl overflow-hidden shadow-2xl bg-white/95 border border-gray-200">
            {loading ? (
              <div className="p-10 text-center text-gray-400 tracking-wide text-lg">Loading numbers...</div>
            ) : fetchError ? (
              <div className="p-10 text-center text-red-600 text-lg">{fetchError}</div>
            ) : (
              <table className="w-full font-medium">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th className="text-left p-3 font-semibold">Numbers</th>
                    <th className="text-left p-3 font-semibold">Current Balance</th>
                    <th className="text-left p-3 font-semibold" colSpan={2}></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedNumbers.map((n) => (
                    <tr key={n.number} className="border-t border-gray-200">
                      <td className="p-3">{n.number}</td>
                      <td className="p-3">
                        <span className={`px-4 py-2 rounded-2xl border-2 font-bold text-base ${getBalanceColor(n.balance)}`}>
                          ${n.balance.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white font-semibold px-4 py-2 rounded-full shadow focus:outline-none focus:ring focus:ring-blue-200 transition text-sm"
                            style={{ minWidth: 120 }}
                            onClick={() => handleFundNumber(n.number)}
                            >
                            <FaCreditCard className="w-5 h-5" />
                            Fund
                            </button>

                      </td>
                      <td className="p-3">
                        {n.balance > 10 && (
                          <button
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-400 hover:from-green-700 hover:to-green-500 text-white font-semibold px-4 py-2 rounded-full shadow focus:outline-none focus:ring focus:ring-green-200 transition text-sm"
                            style={{ minWidth: 120 }}
                            onClick={() => handleTransferMoney(n.number)}
                            >
                            <FaExchangeAlt className="w-5 h-5" />
                            Transfer
                            </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </AuthorizedLayout>
  );
}