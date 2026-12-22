const steps = [
  {
    number: "01",
    title: "Send a quick note",
    description: "Message your nearest branch about the service you need.",
  },
  {
    number: "02",
    title: "Visit your branch",
    description: "Bring your garments to our Jaipur or Alwar shop.",
  },
  {
    number: "03",
    title: "Expert care",
    description: "Each item receives appropriate garment care.",
  },
  {
    number: "04",
    title: "Ready in store",
    description: "Take home your clothes fresh, crisp, and neatly packed.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FAF9F6] px-6 py-24 md:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#789477]">
            Simple by design
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#243D30] sm:text-4xl lg:text-5xl">
            A fresher routine in{" "}
            <span className="font-serif italic font-normal text-[#789477]">
              four steps.
            </span>
          </h2>
        </div>

        {/* Steps Grid with Connecting Line on Desktop */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-[#D7DDD0] lg:block"
          />

          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <li key={step.number} className="group text-center">
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#FAF9F6] bg-[#EAF0E4] font-serif text-lg font-medium text-[#294B38] ring-1 ring-[#D7DDD0] transition-all duration-300 group-hover:bg-[#294B38] group-hover:text-white group-hover:ring-[#294B38]">
                  {step.number}
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#243D30]">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2.5 max-w-[220px] text-sm leading-6 text-[#68736A]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}