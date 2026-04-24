"use client";

import { useState } from "react";
import { FaFacebook } from "react-icons/fa";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus("Sending...");
    setTimeout(() => {
      setStatus("Message sent successfully!");
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="bg-base-200 text-primary min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-care-dark">
            Get in Touch
          </h1>
          <p className="mt-4 text-care-gray max-w-2xl mx-auto text-lg">
            Have questions about our care services? Our team is here to help you
            find the perfect caregiver for your family.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Side: Contact Information */}
          <div className="space-y-8 bg-care-light-gray p-8 md:p-12 rounded-3xl">
            <div>
              <h2 className="text-2xl font-bold text-care-dark mb-6">
                Contact Information
              </h2>
              <p className="text-care-gray mb-8">
                Fill out the form and our team will get back to you within 24
                hours.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-care-primary/10 rounded-full flex items-center justify-center text-care-primary">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-care-gray font-medium uppercase">
                    Phone
                  </p>
                  <p className="text-lg font-bold text-care-dark">
                    +880 1234 567890
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-care-primary/10 rounded-full flex items-center justify-center text-care-primary">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-care-gray font-medium uppercase">
                    Email
                  </p>
                  <p className="text-lg font-bold text-care-dark">
                    support@care.xyz
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-care-primary/10 rounded-full flex items-center justify-center text-care-primary">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-care-gray font-medium uppercase">
                    Office
                  </p>
                  <p className="text-lg font-bold text-care-dark">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons Placeholder */}
            <div className="pt-8 flex gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-base-100 rounded-full flex items-center justify-center shadow-sm hover:text-care-primary cursor-pointer transition-colors"
                >
                  {/* Icons would go here */}
                  <span className="text-xs"><FaFacebook /></span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-base-200 p-2 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-care-dark ml-1">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Peyas Barmon"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-care-primary focus:ring-2 focus:ring-care-primary/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-care-dark ml-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="example@mail.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-care-primary focus:ring-2 focus:ring-care-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-care-dark ml-1">
                  Subject
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-care-primary focus:ring-2 focus:ring-care-primary/20 outline-none transition-all bg-base-300 focus:bg-200">
                  <option>Inquiry about Baby Care</option>
                  <option>Inquiry about Elderly Service</option>
                  <option>Emergency Service Request</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-care-dark ml-1">
                  Message
                </label>
                <textarea
                  required
                  rows="5"
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-care-primary focus:ring-2 focus:ring-care-primary/20 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-base-100 text-white font-bold rounded-xl hover:bg-base-300 transition-all shadow-lg shadow-care-primary/20"
              >
                Send Message
              </button>

              {status && (
                <p className="text-center text-green-600 font-medium animate-pulse">
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
