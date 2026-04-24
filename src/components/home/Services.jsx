import Link from "next/link";
import Image from "next/image";

const SERVICES = [
  {
    id: "baby-care",
    title: "Baby Care",
    description:
      "Expert babysitting and newborn care. We provide a safe, nurturing environment for your little ones to thrive.",
    image:
      "https://images.unsplash.com/photo-1590467590164-c75b94a98575?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJhYnklMjBjYXJlfGVufDB8fDB8fHww",
    price: "500/hr",
    icon: "👶",
  },
  {
    id: "elderly-service",
    title: "Elderly Service",
    description:
      "Compassionate companionship and daily assistance for seniors. Helping them live independently with dignity.",
    image:
      "https://plus.unsplash.com/premium_photo-1663036976879-4baf18adfd5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxkZXJseSUyMGNhcmV8ZW58MHx8MHx8fDA%3D",
    price: "700/hr",
    icon: "👵",
  },
  {
    id: "sick-people-service",
    title: "Sick People Service",
    description:
      "Dedicated nursing and recovery support for family members recovering from illness or surgery.",
    image:
      "https://images.unsplash.com/photo-1765222385397-6c2ea556086f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNpY2slMjBwZW9wbGUlMjBzZXJ2aWNlfGVufDB8fDB8fHww",
    price: "800/hr",
    icon: "🩹",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-care-light-gray">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Our Specialized Services
          </h2>
          <p className="mt-4 text-primary max-w-2xl mx-auto">
            Choose from our range of professional caregiving services tailored
            to meet your family's unique needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-base-100 text-primary rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-care-primary shadow-sm">
                  ৳ {service.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center justify-center w-12 h-12 bg-care-primary/10 rounded-xl mb-4 text-2xl">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-care-dark mb-2">
                  {service.title}
                </h3>
                <p className="text-care-gray text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>

                <div className="flex flex-col gap-3">
                  <Link
                    href={`/service/${service.id}`}
                    className="w-full py-2.5 text-center text-care-primary font-semibold border-2 border-care-primary rounded-lg hover:bg-base-300 hover:text-white transition-colors"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/booking/${service.id}`}
                    className="w-full py-2.5 text-center bg-base-200 text-white font-semibold rounded-lg hover:bg-base-300 transition-colors shadow-sm shadow-care-accent/30"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
