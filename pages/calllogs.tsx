import React, { useEffect, useState } from 'react';
import AuthorizedLayout from '@/components/backend/AuthorizedLayout';

// Pool of numbers you provided earlier
const TO_NUMBERS = [
  '425-555-1234',
  '206-987-6543',
  '360-800-1010',
  '509-310-5000',
  '253-558-1122',
  '425-800-7777',
  '206-555-2015',
  '253-440-1235',
  '360-200-0987',
  '509-555-4411'
];

// Some example "From" numbers (could also use the pool above, but typically from is external)
const FROM_NUMBERS = [
  '+15552223333',
  '+15557778888',
  '+14445556666',
  '+19991112222',
  '+18005551212',
  '+12061236789'
];

// Utility to create random mock call log entries
function createMockCallLog(count: number) {
  const results = [];
  for (let i = 0; i < count; i++) {
    const from = FROM_NUMBERS[Math.floor(Math.random()*FROM_NUMBERS.length)];
    const to = TO_NUMBERS[Math.floor(Math.random()*TO_NUMBERS.length)];
    const duration = +(Math.random() * 20 + 1).toFixed(1); // 1 to 21 minutes
    const cost = +(duration * (Math.random() * 0.08 + 0.02)).toFixed(2); // $0.02 to $0.10 per minute
    const status = Math.random() < 0.82 ? 'completed' : (Math.random() < 0.5 ? 'missed' : 'failed');
    results.push({
      id: `call${i+1}`,
      from,
      to,
      duration,
      cost,
      status
    });
  }
  return results;
}

const columns = [
  { key: 'from', label: 'From' },
  { key: 'to', label: 'To' },
  { key: 'duration', label: 'Minutes' },
  { key: 'cost', label: 'Cost (USD)' },
  { key: 'status', label: 'Status' }
];

export default function CallLogPage() {
  const [callLog, setCallLog] = useState<any[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setCallLog(createMockCallLog(25));
    }, 400);
  }, []);

  return (
    <AuthorizedLayout>
      <main className="max-w-4xl mx-auto pt-8 px-4">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Call Log</h1>
        <div className="mb-8 bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          {callLog.length === 0 ? (
            <div className="py-10 text-center text-gray-400 tracking-wide text-lg">Loading calls...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full font-medium">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    {columns.map(col => (
                      <th key={col.key} className="text-left p-3 font-semibold">{col.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {callLog.map(call => (
                    <tr key={call.id} className="border-t border-gray-200">
                      <td className="p-3">{call.from}</td>
                      <td className="p-3">{call.to}</td>
                      <td className="p-3">{call.duration.toFixed(1)}</td>
                      <td className="p-3">${call.cost.toFixed(2)}</td>
                      <td className="p-3">
                        <span className={
                          call.status === 'completed'
                            ? 'px-3 py-1 rounded bg-green-100 text-green-800 font-semibold text-xs'
                            : call.status === 'missed'
                              ? 'px-3 py-1 rounded bg-yellow-100 text-yellow-800 font-semibold text-xs'
                              : 'px-3 py-1 rounded bg-red-100 text-red-700 font-semibold text-xs'
                        }>
                          {call.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </AuthorizedLayout>
  );
}