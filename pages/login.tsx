import React, { useState } from 'react';
import { useRouter } from 'next/router';

// Use a real HTTP-only cookie/session in production. This simulates that.
function setSessionCookie(user) {
  document.cookie = `sessionUser=${encodeURIComponent(JSON.stringify(user))}; path=/; max-age=3600;`;
}
export function getSessionUser() {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|; )sessionUser=([^;]*)/);
  try { return match ? JSON.parse(decodeURIComponent(match[1])) : null; } catch { return null; }
}
export function clearSessionUser() {
  document.cookie = 'sessionUser=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [oneTimeCode, setOneTimeCode] = useState('');
  const sentCode = '13579246';

  async function handleGetCode() {
    setError(null);
    setLoading(true);
    await new Promise(res => setTimeout(res, 1000));
    setStep('otp');
    setLoading(false);
  }

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise(res => setTimeout(res, 800));
    if (oneTimeCode === sentCode) {
      setSessionCookie({ email, name: 'Jane Doe' });
      router.push('/dashboard');
    } else {
      setError('Incorrect code. Please try again.');
      setStep('email');
      setEmail('');
      setOneTimeCode('');
      setLoading(false);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-blue-100">
        <div className="flex justify-center mb-6">
          {/* Phone Friday logo (replace /logo.svg with your actual logo path or use an <img> link) */}
          <img
            src="/logo.svg"
            alt="Phone Friday Logo"
            className="h-14 w-auto"
            style={{ minHeight: "3rem" }}
          />
        </div>
        <h1 className="text-2xl font-bold mb-6 text-blue-700 text-center">Login</h1>
        {step === 'email' && (
          <>
            <label className="block font-semibold mb-2">Enter your Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              className="w-full border border-gray-300 p-3 rounded mb-4"
              placeholder="you@example.com"
              autoFocus
              required
            />
            <button
              onClick={handleGetCode}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 mb-2"
              disabled={!email || loading}
            >
              {loading ? 'Processing...' : 'Get One Time Password'}
            </button>
          </>
        )}
        {step === 'otp' && (
          <form onSubmit={handleVerifyCode}>
            <label className="block font-semibold mb-2">Enter One Time Password</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={oneTimeCode}
              onChange={e => setOneTimeCode(e.target.value.replace(/\D/g, ''))}
              disabled={loading}
              className="w-full border border-gray-300 p-3 rounded mb-4"
              placeholder="8 digit code"
              autoFocus
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-200 mb-2"
              disabled={oneTimeCode.length !== 8 || loading}
            >
              {loading ? 'Authenticating...' : 'Login'}
            </button>
            <div className="text-xs text-gray-400 mb-2">
              (Check your email for your one-time code)
            </div>
          </form>
        )}
        {error && (
          <div className="mt-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>
        )}
      </div>
    </div>
  );
}