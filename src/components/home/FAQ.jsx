"use client";
import { useState } from "react";

const FAQ_DATA = [
  {
    question: "How do you verify your caregivers?",
    answer:
      "Safety is our top priority. Every caregiver on Care.xyz undergoes a rigorous multi-step verification process, including NID verification, professional background checks, and personal interviews. We also collect and display reviews from other families.",
  },
  {
    question: "How do I pay for the services?",
    answer:
      "You can book services directly through our platform. Once your booking is confirmed, you can pay via secure online methods like Stripe (Credit/Debit Cards) or Mobile Banking. An invoice will be sent to your email immediately after booking.",
  },
  {
    question: "Can I cancel a booking if my plans change?",
    answer:
      "Yes, you can cancel a booking from your 'My Bookings' page. If the status is still 'Pending', cancellation is instant. For 'Confirmed' bookings, please refer to our cancellation policy for refund details.",
  },
  {
    question: "Are the caregivers available for emergency care?",
    answer:
      "Yes, we have a pool of caregivers available 24/7. While we recommend booking at least 24 hours in advance, you can select 'Urgent Care' for immediate requirements, and our system will match you with the nearest available professional.",
  },
  {
    question: "What happens if I'm not happy with the service?",
    answer:
      "We strive for excellence, but if a service doesn't meet your expectations, our support team is here to help. You can report an issue through the platform, and we will mediate or offer a replacement caregiver.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-care-light-gray">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 text-primary">
          <h2 className="text-3xl md:text-4xl font-bold text-care-dark">
            Common Questions
          </h2>
          <p className="mt-4 text-care-gray">
            Everything you need to know about our caregiving services and how
            the platform works.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => (
            <div
              key={index}
              className="bg-base-100 text-primary rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-semibold text-care-dark pr-4">
                  {faq.question}
                </span>
                <span
                  className={`transform transition-transform duration-300 ${activeIndex === index ? "rotate-180" : "rotate-0"}`}
                >
                  <svg
                    className="w-6 h-6 text-care-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-6 pt-0 text-care-gray leading-relaxed border-t border-gray-50">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support CTA */}
        <div className="mt-12 text-center">
          <p className="text-primary">
            Still have questions?{" "}
            <a
              href="mailto:support@care.xyz"
              className="text-care-primary font-bold hover:underline"
            >
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
