import Image from "next/image";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ariful Islam",
    role: "Parent",
    comment:
      "The babysitting service was a lifesaver. The caregiver was punctual, professional, and my daughter loved her! Highly recommended for busy parents.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    role: "Family Member",
    comment:
      "Finding reliable care for my elderly father was stressful until I found Care.xyz. The process was seamless and the support was excellent.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
];

const METRICS = [
  { label: "Successful Bookings", value: "10,000+" },
  { label: "Verified Caregivers", value: "450+" },
  { label: "Client Satisfaction", value: "98%" },
  { label: "Emergency Responses", value: "24/7" },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-base-200 overflow-hidden text-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Success Metrics (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-care-dark">
                Our Impact in <span className="text-care-primary">Numbers</span>
              </h2>
              <p className="mt-4 text-care-gray">
                We take pride in the trust thousands of families place in us
                every day. Our platform is built on transparency and reliable
                results.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {METRICS.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-base-100 rounded-2xl border border-gray-100 hover:border-care-primary/30 transition-colors"
                >
                  <div className="text-2xl md:text-3xl font-extrabold text-care-primary">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-care-dark mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Testimonials (7 columns) */}
          <div className="lg:col-span-7 relative">
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-care-accent/5 rounded-full blur-3xl"></div>

            <div className="space-y-6 relative z-10">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="bg-base-100 p-8 rounded-3xl shadow-sm ring-1 ring-gray-100 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-care-primary/10">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="italic text-care-gray text-lg leading-relaxed">
                      "{t.comment}"
                    </p>
                    <div>
                      <h4 className="font-bold text-care-dark">{t.name}</h4>
                      <p className="text-sm text-care-primary font-medium">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
