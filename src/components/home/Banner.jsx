"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDE_DATA = [
  {
    id: 1,
    title: "Reliable Care, Just Like Family.",
    description:
      "Trusted caregivers for your children and elderly loved ones – anytime, anywhere. Experience compassionate support.",
    image:
      "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=1200&auto=format&fit=crop", // Child Care
    cta: "Book Child Care",
    link: "/service/baby-sitting",
  },
  {
    id: 2,
    title: "Dignity and Comfort for the Elderly.",
    description:
      "Professional elderly care services designed to provide comfort, companionship, and medical support at home.",
    image:
      "https://plus.unsplash.com/premium_photo-1663036892289-f19453cb7915?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZWxkZXJseSUyMGNhcmV8ZW58MHx8MHx8fDA%3D", // Elderly Care
    cta: "Explore Elderly Care",
    link: "/service/elderly-care",
  },
  {
    id: 3,
    title: "Special Care for Your Loved Ones.",
    description:
      "Dedicated support for sick family members. Our trained professionals ensure recovery is handled with patience.",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop", // Sick Care
    cta: "View Care Options",
    link: "/service/sick-care",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  // Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDE_DATA.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gray-900">
      {/* Slides */}
      {SLIDE_DATA.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 bg-black/50 z-10" />
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />

          {/* Content */}
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl animate-fade-in-up">
              {slide.title}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl">
              {slide.description}
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href={slide.link}
                className="px-8 py-3 bg-care-accent hover:bg-care-accent-dark text-white font-bold rounded-lg transition-colors"
              >
                {slide.cta}
              </Link>
              <Link
                href="/services"
                className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/30 rounded-lg transition-colors"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3">
        {SLIDE_DATA.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all ${
              i === current ? "w-8 bg-care-accent" : "w-3 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
