import React, { useState } from "react";
import AuthorizedLayout from "@/components/backend/AuthorizedLayout";

const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Australia/Sydney",
];

export default function ProfilePage() {
  // Normally, clientId would come from your authentication/session/user API
  const clientId = "C-0123456789";

  const [form, setForm] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 555-123-4567",
    timezone: "America/Chicago",
    address: "",
    company: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Send `form` to your backend here.
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  }

  return (
    <AuthorizedLayout>
      <main className="max-w-xl mx-auto pt-8 px-4">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Profile</h1>
        <form
          className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 flex flex-col gap-5"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="clientId">
              Client ID
            </label>
            <input
              className="w-full px-4 py-2 rounded border border-gray-200 bg-gray-100 text-gray-500 font-mono"
              type="text"
              name="clientId"
              id="clientId"
              value={clientId}
              readOnly
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="name">
              Name
            </label>
            <input
              required
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              type="text"
              name="name"
              id="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">
              Email
            </label>
            <input
              required
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="phone">
              Phone
            </label>
            <input
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              type="tel"
              name="phone"
              id="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="address">
              Address
            </label>
            <input
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              type="text"
              name="address"
              id="address"
              value={form.address}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="company">
              Company
            </label>
            <input
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              type="text"
              name="company"
              id="company"
              value={form.company}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="timezone">
              Timezone
            </label>
            <select
              className="w-full px-4 py-2 rounded border border-gray-300 focus:ring focus:ring-blue-200"
              name="timezone"
              id="timezone"
              value={form.timezone}
              onChange={handleChange}
            >
              {TIMEZONES.map(tz => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
          >
            {submitted ? "Saved!" : "Save Profile"}
          </button>
        </form>
      </main>
    </AuthorizedLayout>
  );
}