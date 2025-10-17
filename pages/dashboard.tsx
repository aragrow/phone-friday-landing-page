import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getSessionUser, clearSessionUser } from './login';

const navLinks = [
  { name: "Profile", href: "#" },
  { name: "Settings", href: "#" },
  { name: "Replenish Balance", href: "/fundnumber" },
  { name: "Call Logs", href: "#" },
  { name: "Support", href: "#" }
];

function getBalanceColor(amount: number) {
  if (amount < 5) return "bg-red-500 text-white";
  if (amount < 15) return "bg-yellow-400 text-blue-900";
  return "bg-green-500 text-white";
}

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [businessNumbers, setBusinessNumbers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    const user = getSessionUser();
    if (!user) {
      router.replace('/login');
    } else {
      setSession(user);
    }
  }, [router]);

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

  const handleLogOff = () => {
    clearSessionUser();
    setMenuOpen(false);
    router.push('/login');
  };

  const handleFundNumber = (number: string) => {
    router.push({
      pathname: '/fundnumber',
      query: {
        client: session.email,
        number: number
      }
    });
  };

  const handleTransferMoney = (number: string) => {
    alert(`Transfer money from ${number}`);
  };

  if (!session) return null;

  const sortedNumbers = [...businessNumbers].sort((a, b) => a.balance - b.balance);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navigation */}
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
        <div className="hidden md:flex">
          <button
            onClick={handleLogOff}
            className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-4 py-2 rounded-lg shadow ml-4"
          >
            Log Off
          </button>
        </div>
        <button
          className="md:hidden ml-auto text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            }
          </svg>
        </button>
        {menuOpen &&
          <div className="absolute top-16 left-0 w-full bg-blue-800 z-20 shadow-lg flex flex-col px-4 py-4 gap-2 md:hidden">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="block text-lg py-2 px-3 rounded text-white hover:bg-blue-600"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={handleLogOff}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow mt-3"
            >
              Log Off
            </button>
          </div>
        }
      </nav>
      <main className="max-w-4xl mx-auto mt-12 px-4">
        {/* Client info */}
        <div className="mb-6">
          <span className="block text-lg font-bold text-blue-700">
            Welcome, {session.name}
          </span>
          <span className="block text-sm text-gray-500 mt-1">
            Client email: <span className="font-mono text-blue-800">{session.email}</span>
          </span>
        </div>
        <h3 className="text-lg font-semibold mb-2">Your Business Numbers</h3>
        <div className="mb-4 flex gap-4 items-center flex-wrap">
          <span className="flex items-center">
            <span className="inline-block w-4 h-4 rounded-full bg-red-500 mr-2"></span>
            <span className="text-sm text-gray-800 font-medium">&lt; $5 Low Balance</span>
          </span>
          <span className="flex items-center">
            <span className="inline-block w-4 h-4 rounded-full bg-yellow-400 mr-2"></span>
            <span className="text-sm text-gray-800 font-medium">&lt; $15 Moderate</span>
          </span>
          <span className="flex items-center">
            <span className="inline-block w-4 h-4 rounded-full bg-green-500 mr-2"></span>
            <span className="text-sm text-gray-800 font-medium">&ge; $15 Healthy</span>
          </span>
          <span className="flex items-center">
            <span className="text-sm text-blue-800 font-medium">&ge; than $10 to Transfer</span>
          </span>
        </div>
        <div className="mb-8">
          {loading ? (
            <div className="p-6 text-gray-400">Loading numbers...</div>
          ) : fetchError ? (
            <div className="p-6 text-red-600">{fetchError}</div>
          ) : (
            <table className="w-full bg-white border rounded shadow">
              <thead>
                <tr className="bg-blue-100">
                  <th className="text-left p-2 font-semibold">Number</th>
                  <th className="text-left p-2 font-semibold">Current Balance</th>
                  <th className="text-left p-2 font-semibold" colSpan={2}></th>
                </tr>
              </thead>
              <tbody>
                {sortedNumbers.map((n) => (
                  <tr key={n.number}>
                    <td className="p-2">{n.number}</td>
                    <td className="p-2">
                      <span className={`px-3 py-1 rounded-full font-semibold ${getBalanceColor(n.balance)}`}>
                        ${n.balance.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-2">
                      <button
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-1 rounded-lg shadow text-sm mr-2"
                        onClick={() => handleFundNumber(n.number)}
                      >
                        Fund Number
                      </button>
                    </td>
                    <td className="p-2">
                      {n.balance > 10 && (
                        <button
                          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-1 rounded-lg shadow text-sm"
                          onClick={() => handleTransferMoney(n.number)}
                        >
                          Transfer Money
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}