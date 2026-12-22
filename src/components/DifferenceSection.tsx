const standards = [
  {
    number: "01",
    title: "Individual inspection",
    description:
      "Every garment is checked for fabric type, trims, and care labels before cleaning begins.",
  },
  {
    number: "02",
    title: "Fabric-specific care",
    description:
      "Daily cottons, tailored workwear, and delicate occasion pieces each follow a dedicated process.",
  },
  {
    number: "03",
    title: "Thoughtful finishing",
    description:
      "Careful drying, clean steam pressing, and crisp folding so clothes stay ready to step into.",
  },
  {
    number: "04",
    title: "Three convenient branches",
    description:
      "Consistent garment care across our Pratap Nagar, Reni, and Ambedkar Nagar shops—just message ahead before you visit.",
  },
];

export default function DifferenceSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#21382B] px-6 py-24 text-[#FAF9F6] md:px-12 lg:py-32"
    >
      {/* Subtle tonal corner glow (kept very restrained) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#355945]/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-20">
        {/* LEFT: Editorial Story & CTA */}
        <div className="lg:col-span-5">
          <div className="mb-6 flex items-center gap-3.5">
            <span className="h-px w-8 bg-[#A9C0A4]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B9CEB5]">
              The Fresh Fold Difference
            </p>
          </div>

          <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#FAF9F6] sm:text-5xl">
            Because your clothes deserve a little{" "}
            <span className="font-serif font-normal italic tracking-normal text-[#C6D8C1]">
              more care.
            </span>
          </h2>

          <p className="mt-7 max-w-md text-base leading-8 text-[#D0DBCF]">
            We&apos;re building a calmer, more reliable garment-care
            experience—bringing together careful fabric handling, refined
            finishing, and attentive in-store service.
          </p>

          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#FAF9F6] px-8 py-4 text-sm font-semibold text-[#21382B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBF0E6]"
          >
            <span>Experience Fresh Fold</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>

        {/* RIGHT: Hairline-divided editorial standards list */}
        <div className="lg:col-span-7">
          <ol className="divide-y divide-[#FAF9F6]/15 border-y border-[#FAF9F6]/15">
            {standards.map((item) => (
              <li
                key={item.number}
                className="group grid grid-cols-1 gap-3 py-8 transition-all duration-300 sm:grid-cols-[4rem_1fr] sm:items-start sm:gap-6 sm:hover:pl-2"
              >
                <span className="font-serif text-xl italic text-[#A9C0A4] transition-colors duration-300 group-hover:text-[#FAF9F6]">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#FAF9F6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-[#C8D6C6] sm:text-[0.95rem]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}