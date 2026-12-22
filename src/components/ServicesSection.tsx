import type { ReactNode } from "react";

type ServiceItem = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
};

const services: ServiceItem[] = [
  {
    number: "01",
    title: "Dry Cleaning",
    subtitle: "Suits, blazers & delicate wear",
    description:
      "Expert garment care for your everyday and premium clothing.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 6a2.5 2.5 0 1 1 3.7 2.2c-.7.4-1.2 1-1.2 1.8v1"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 11 3.6 16.4A1.2 1.2 0 0 0 4.3 18.5h15.4a1.2 1.2 0 0 0 .7-2.1L12 11Z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Wash & Fold",
    subtitle: "Daily essentials, neatly packed",
    description:
      "Fresh, clean and neatly folded clothes, ready to wear.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <rect x="4" y="4.5" width="16" height="4" rx="2" />
        <rect x="4" y="10" width="16" height="4" rx="2" />
        <rect x="4" y="15.5" width="16" height="4" rx="2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Wash & Iron",
    subtitle: "Crisp, ready-to-wear finish",
    description:
      "A crisp, polished finish for your everyday essentials.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path strokeLinecap="round" d="M3.5 18h17" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.5 15.5 7 12a3 3 0 0 1 2.1-.9H19a1.5 1.5 0 0 1 1.5 1.5v2.9H3.5Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 11V8.5A1.5 1.5 0 0 1 10.5 7h5.8a1.5 1.5 0 0 1 1.45 1.13L18.5 11"
        />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Premium Garment Care",
    subtitle: "Silk, ethnic & occasion outfits",
    description:
      "Special attention for delicate fabrics and special outfits.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 4.5 12.8 10.2 18.5 12l-5.7 1.8L11 19.5l-1.8-5.7L3.5 12l5.7-1.8L11 4.5Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18.5 3.5 19.2 5.3 21 6l-1.8.7-.7 1.8-.7-1.8L16 6l1.8-.7.7-1.8Z"
        />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#F0F1EA] px-6 py-24 md:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#789477]" />
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#789477]">
                What we offer
              </p>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#243D30] sm:text-4xl lg:text-5xl">
              Care for every kind of{" "}
              <span className="font-serif italic font-normal text-[#789477]">
                wear.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#68736A] md:text-right md:text-base">
            From everyday essentials to your most treasured outfits, discover
            garment care made thoughtful.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.number}
              className="group flex flex-col rounded-3xl border border-[#E2E6DB] bg-white p-7 shadow-sm shadow-[#243D30]/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C7D1BF] hover:shadow-xl hover:shadow-[#243D30]/10"
            >
              {/* Top Row: Number + Icon */}
              <div className="flex items-start justify-between">
                <span className="font-serif text-sm italic text-[#789477]">
                  {service.number}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F3EC] text-[#294B38] transition-colors duration-300 group-hover:bg-[#294B38] group-hover:text-white">
                  {service.icon}
                </div>
              </div>

              {/* Card Text */}
              <h3 className="mt-9 text-xl font-semibold tracking-tight text-[#243D30]">
                {service.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#789477]">
                {service.subtitle}
              </p>
              <p className="mt-4 text-sm leading-7 text-[#68736A]">
                {service.description}
              </p>

              {/* Bottom Action Link */}
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-[#294B38] transition-colors group-hover:text-[#1E392A]"
              >
                <span>Explore service</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}