import Image from "next/image";
import Link from "next/link";

export default function About() {
  const stats = [
    { label: "Reliable Caregivers", value: "500+" },
    { label: "Happy Families", value: "2k+" },
    { label: "Service Hours", value: "15k+" },
    { label: "Trust Rating", value: "4.9/5" },
  ];

  return (
    <section className="py-16 md:py-24 bg-base-200 text-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Visual Element */}
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl z-10">
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop"
                alt="Caregiver providing support"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-care-accent/20 rounded-full -z-0 hidden md:block"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-care-primary/20 rounded-xl -z-0 hidden md:block"></div>
          </div>

          {/* Right Side: Mission Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 bg-care-primary/10 text-care-primary font-semibold rounded-full text-sm tracking-wide uppercase">
              Our Mission
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-care-dark leading-tight">
              Making Caregiving Easy, Secure, and Accessible for Everyone
            </h2>
            <p className="text-lg text-care-gray leading-relaxed">
              At{" "}
              <span className="font-semibold text-care-primary">Care.xyz</span>,
              we understand that finding a trusted hand for your children or
              elderly parents is a deeply personal journey. Our platform bridges
              the gap between families in need and vetted, professional
              caregivers.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <svg
                    className="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-care-gray font-medium">
                  Verified and background-checked caregivers.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <svg
                    className="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-care-gray font-medium">
                  Secure booking and transparent pricing systems.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <svg
                    className="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-care-gray font-medium">
                  Available 24/7 for emergency and scheduled care.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center text-care-primary font-bold hover:underline"
              >
                Learn more about our journey
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-care-primary">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-care-gray mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
