const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const shopLocations = [
  {
    title: "Jaipur — Pratap Nagar",
    detail: "NRI Circle, Pratap Nagar, Jaipur",
  },
  {
    title: "Alwar — Reni (Main)",
    detail: "Ashok Vatika, Rajgarh Road, Reni 301409",
  },
  {
    title: "Alwar — Ambedkar Nagar",
    detail: "Palka Road, Near Somya Vihar, Alwar",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C3025] px-6 pb-10 pt-20 text-[#FAF9F6] md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#"
              className="text-2xl font-bold tracking-tight text-[#FAF9F6]"
            >
              FRESH FOLD<span className="text-[#9AB596]">.</span>
            </a>
            <p className="mt-3 font-serif text-base italic text-[#C6D8C1]">
              Freshness with Every Fold.
            </p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#B8C7B7]">
              Thoughtful laundry, professional dry cleaning, and attentive
              garment care across Jaipur and Alwar.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AB596]">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D6E1D5] transition-colors hover:text-[#FAF9F6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AB596]">
              Our Shops
            </p>
            <ul className="mt-5 space-y-4">
              {shopLocations.map((shop) => (
                <li key={shop.title}>
                  <p className="text-sm font-medium text-[#FAF9F6]">
                    {shop.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-[#B8C7B7]">
                    {shop.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AB596]">
              Get in Touch
            </p>
            <div className="mt-5 space-y-3.5 text-sm">
              <div>
                <p className="text-xs text-[#9AB596]">Proprietor</p>
                <p className="mt-0.5 font-medium text-[#FAF9F6]">Kavita</p>
              </div>

              <div>
                <p className="text-xs text-[#9AB596]">Phone</p>
                <a
                  href="tel:+919782083076"
                  className="mt-0.5 inline-block font-medium text-[#FAF9F6] transition-colors hover:text-[#C6D8C1]"
                >
                  +91 97820 83076
                </a>
              </div>

              <a
                href="https://wa.me/919782083076"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/25 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF9F6] transition hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#1C3025]"
              >
                <span>Message on WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (Static year prevents Next.js prerender issue) */}
        <div className="mt-16 flex flex-col gap-3 border-t border-[#FAF9F6]/15 pt-7 text-xs text-[#A8B8A7] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Fresh Fold. All rights reserved.</p>
          <p>Prop. Kavita · Jaipur &amp; Alwar, Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}