import React from "react";
import { useRouter } from "next/router";
import { FaHome, FaUser, FaCog, FaCreditCard, FaPhone, FaHeadset } from "react-icons/fa";

// Note: Dashboard link now points to '/dashboard'
const navLinks = [
  { name: "Dashboard", href: "/dashboard", icon: <FaHome className="w-5 h-5" /> },
  { name: "Profile", href: "/profile", icon: <FaUser className="w-5 h-5" /> },
  { name: "Settings", href: "/settings", icon: <FaCog className="w-5 h-5" /> },
  { name: "Call Logs", href: "/calllogs", icon: <FaPhone className="w-5 h-5" /> },
  { name: "Support", href: "/supports", icon: <FaHeadset className="w-5 h-5" /> }
];

export default function Navigation({ onLogOff }) {
  const router = useRouter();

  return (
    <nav
      className="flex flex-row items-center justify-center w-full overflow-x-auto gap-4 py-2"
      aria-label="Primary"
    >
      {navLinks.map(link => {
        // Robustly highlights current menu item including Dashboard at /dashboard
        const isActive =
          router.pathname === link.href ||
          (link.href !== "/" && router.pathname.startsWith(link.href));
        return (
          <a
            key={link.name}
            href={link.href}
            className={`flex items-center gap-2 px-3 py-1 text-base font-medium border-b-2 transition whitespace-nowrap
              ${isActive
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-gray-700 hover:text-blue-600 hover:border-blue-300"}
            `}
            aria-current={isActive ? "page" : undefined}
            tabIndex={0}
          >
            <span aria-hidden="true">{link.icon}</span>
            <span>{link.name}</span>
          </a>
        );
      })}
      <button
        onClick={onLogOff}
        className="ml-6 px-4 py-2 text-base font-semibold border border-gray-300 rounded bg-white text-blue-800 hover:bg-blue-50 hover:border-blue-300 transition focus:outline-none focus:ring-2 focus:ring-blue-200 whitespace-nowrap"
        style={{ flexShrink: 0 }}
      >
        Log Off
      </button>
    </nav>
  );
}