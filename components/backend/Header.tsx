import React, { useEffect, useState } from "react";

export default function Header() {
  // Update time every second
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Format time as hh:mm:ss AM/PM
  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <header className="bg-white h-20 px-6 md:px-12 flex items-center border-b border-gray-200 shadow-sm fixed top-0 w-full z-30">
      <div className="flex items-center flex-1 min-w-0">
        <span className="mr-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 60 48" aria-label="Logo" fill="none">
            <g>
              <rect x="2" y="6" width="36" height="36" rx="9" fill="#2563eb" />
              <rect x="9" y="13" width="22" height="22" rx="5" fill="#fff" />
              <path d="M17 28 a4 4 0 0 0 8 0" stroke="#2563eb" strokeWidth="2.2" fill="none" />
              <rect x="14" y="18" width="4" height="2" rx="1" fill="#82aaff"/>
              <rect x="24" y="18" width="4" height="2" rx="1" fill="#82aaff"/>
              <rect x="18" y="21" width="8" height="2.1" rx="1" fill="#2563eb" />
              <circle cx="31" cy="12" r="2" fill="#facc15" />
            </g>
          </svg>
        </span>
        <span className="font-bold text-xl md:text-2xl text-gray-900 tracking-wide">Phone</span>
        <span className="font-bold text-xl md:text-2xl ml-2 tracking-wide" style={{ color: '#2563eb' }}>Friday</span>
      </div>
      <div className="flex flex-col items-end justify-center ml-8">
        <span className="text-sm text-gray-800 font-semibold leading-tight">John Doe</span>
        <span className="text-xs text-gray-500 leading-tight">{formattedTime}</span>
      </div>
    </header>
  );
}