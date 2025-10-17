import React from "react";

export default function Footer() {
  return (
    <footer className="w-full mt-20 pt-6 pb-6 text-center text-gray-400 text-sm border-t border-gray-200 bg-white">
      &copy; {new Date().getFullYear()} Phone Friday. All rights reserved.
    </footer>
  );
}
