import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getSessionUser, clearSessionUser } from "../../pages/login";
import Header from "./Header";
import Navigation from "./Navigation";
import Footer from "./Footer";

export default function AuthorizedLayout({ children }) {
  const router = useRouter();
  const [session, setSession] = useState(null);

  useEffect(() => {
    const user = getSessionUser();
    if (!user) {
      router.replace("/login");
    } else {
      setSession(user);
    }
  }, [router]);

  const handleLogOff = () => {
    clearSessionUser();
    router.push("/login");
  };

  if (session === null) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      {/* Centered navigation with consistent max width and no wrapping */}
      <div className="pt-20 px-2 flex justify-center w-full">
        <div className="max-w-screen-lg w-full">
          <Navigation onLogOff={handleLogOff} />
        </div>
      </div>
      {/* Centered main content area */}
      <main className="flex-1 pt-6 flex justify-center w-full px-2">
        <div className="w-full max-w-screen-lg">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}