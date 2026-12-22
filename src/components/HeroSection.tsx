import Image from "next/image";

const disciplines = [
  "Dry Cleaning",
  "Wash & Fold",
  "Steam Pressing",
  "Delicate Silks & Wool",
  "Formal & Occasion Wear",
  "Garment Inspection",
];

const promises = [
  {
    label: "Care Standard",
    value: "Fabric-specific treatment",
  },
  {
    label: "Finishing",
    value: "Crisp press & careful fold",
  },
  {
    label: "Locations",
    value: "Jaipur & Alwar branches",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6]">
      {/* Subtle architectural background tone on the right for desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] bg-[#F2F3EC]/70 lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-14 md:px-12 lg:grid-cols-12 lg:gap-16 lg:pb-24 lg:pt-20">
        {/* LEFT: Editorial Typography */}
        <div className="lg:col-span-6">
          <div className="mb-8 flex items-center gap-3.5">
            <span className="h-px w-10 bg-[#789477]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6E866D]">
              Premium Laundry &amp; Garment Care
            </p>
          </div>

          <h1 className="max-w-xl text-[3rem] font-semibold leading-[1.03] tracking-[-0.03em] text-[#243D30] sm:text-6xl lg:text-[4.5rem]">
            Freshness with every{" "}
            <span className="font-serif font-normal italic tracking-normal text-[#789477]">
              fold.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#5D675F] md:text-[1.05rem]">
            Thoughtful laundry, crisp steam finishing, and specialist dry
            cleaning designed for wardrobes that deserve calm, attentive care.
          </p>

          {/* Primary + Quiet Secondary CTA */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#294B38] px-8 py-4 text-sm font-semibold tracking-wide text-[#FAF9F6] shadow-lg shadow-[#294B38]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E392A] hover:shadow-xl hover:shadow-[#294B38]/20"
            >
              <span>Send an enquiry</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 border-b border-[#294B38]/30 pb-1 text-sm font-semibold text-[#294B38] transition-colors hover:border-[#294B38]"
            >
              <span>Explore services</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          {/* Quiet Hairline Promise Row */}
          <div className="mt-14 grid grid-cols-1 gap-5 border-t border-[#DDE2D7] pt-7 sm:grid-cols-3 sm:gap-6">
            {promises.map((item) => (
              <div key={item.label}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#789477]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-[#243D30]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Framed Editorial Photograph (no clutter on top) */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="group relative mx-auto max-w-lg lg:max-w-none">
            {/* Offset architectural hairline border behind the photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 top-5 left-5 hidden rounded-2xl border border-[#C9D2C1] sm:block"
            />

            {/* Main Photo Frame */}
            <div className="relative overflow-hidden rounded-2xl border border-[#DCE1D6] bg-[#E7EBDD] shadow-2xl shadow-[#243D30]/10">
              <div className="relative aspect-[4/4.3] w-full sm:aspect-[5/4.4]">
                <Image
                  src="/hero-laundry.jpg"
                  alt="Freshly laundered and neatly folded textiles cared for by Fresh Fold"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle warm-green glaze so cool fabric tones blend with the ivory palette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E3528]/30 via-[#294B38]/[0.04] to-[#FAF9F6]/10"
                />
              </div>

              {/* Clean magazine-style caption strip tucked neatly BELOW the photo */}
              <div className="flex items-center justify-between border-t border-[#E4E8DF] bg-[#FAF9F6] px-6 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#789477]">
                  The Fresh Fold Standard
                </p>
                <p className="font-serif text-sm italic text-[#243D30]">
                  Care in every detail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Editorial Craft Strip */}
      <div className="relative border-y border-[#E2E6DB] bg-[#F4F5EF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 md:justify-between md:px-12">
          {disciplines.map((item, index) => (
            <div key={item} className="flex items-center gap-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#556458]">
                {item}
              </span>
              {index < disciplines.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-[#789477] xl:inline-block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}