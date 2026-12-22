"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";

const WHATSAPP_NUMBER = "919782083076";
const DISPLAY_PHONE = "+91 97820 83076";
const TEL_HREF = "tel:+919782083076";

const branches = [
  {
    id: "jaipur-pratap-nagar",
    number: "01",
    city: "Jaipur",
    label: "Jaipur Branch",
    name: "Pratap Nagar",
    address: "NRI Circle, Pratap Nagar, Jaipur, Rajasthan",
  },
  {
    id: "alwar-reni",
    number: "02",
    city: "Alwar",
    label: "Alwar · Main Branch",
    name: "Reni",
    address:
      "Ashok Vatika, Near Girls Hostel, Rajgarh Road, Reni, Alwar, Rajasthan 301409",
  },
  {
    id: "alwar-ambedkar-nagar",
    number: "03",
    city: "Alwar",
    label: "Alwar Branch",
    name: "Ambedkar Nagar",
    address:
      "Palka Road, Near Somya Vihar, Ambedkar Nagar, Alwar, Rajasthan",
  },
];

const serviceOptions = [
  "Dry Cleaning",
  "Wash & Fold",
  "Wash & Iron",
  "Premium Garment Care",
];

type SubmitFeedback = {
  whatsappUrl: string;
  savedToDatabase: boolean;
};

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0].id);
  const [service, setService] = useState(serviceOptions[0]);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNote = note.trim();
    const chosenBranch =
      branches.find((item) => item.id === selectedBranchId) ?? branches[0];

    const messageLines = [
      "Hello Fresh Fold, I am sharing a quick service enquiry.",
      "",
      `Name: ${trimmedName}`,
      ...(trimmedPhone ? [`Phone: ${trimmedPhone}`] : []),
      `Nearest branch: ${chosenBranch.city} — ${chosenBranch.name}`,
      `Service: ${service}`,
      ...(trimmedNote ? [`Note: ${trimmedNote}`] : []),
    ];

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    let savedToDatabase = false;
    const supabase = getSupabaseClient();

    if (supabase) {
      const { error } = await supabase.from("enquiries").insert({
        customer_name: trimmedName,
        phone: trimmedPhone || null,
        branch_id: chosenBranch.id,
        service_name: service,
        note: trimmedNote || null,
      });

      if (error) {
        console.error("Could not save enquiry:", error.message);
      } else {
        savedToDatabase = true;
        setName("");
        setPhone("");
        setNote("");
      }
    }

    setFeedback({ whatsappUrl, savedToDatabase });
    setSubmitting(false);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="bg-[#FAF9F6] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-16">
        {/* LEFT: Proprietor, Phone & 3 Shop Locations */}
        <div className="lg:col-span-5">
          <div className="mb-6 flex items-center gap-3.5">
            <span className="h-px w-8 bg-[#789477]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6E866D]">
              Enquire &amp; Locations
            </p>
          </div>

          <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#243D30] sm:text-5xl">
            Ready for fresher{" "}
            <span className="font-serif font-normal italic tracking-normal text-[#789477]">
              days ahead?
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#5D675F]">
            Send a quick message to let your nearest branch know what you need,
            or visit any of our three shops across Jaipur and Alwar.
          </p>

          {/* Direct Contact Summary */}
          <div className="mt-9 grid grid-cols-1 gap-6 border-y border-[#DDE2D7] py-6 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#789477]">
                Call or WhatsApp
              </p>
              <a
                href={TEL_HREF}
                className="mt-1.5 inline-block text-lg font-semibold tracking-tight text-[#243D30] transition-colors hover:text-[#789477]"
              >
                {DISPLAY_PHONE}
              </a>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#789477]">
                Proprietor
              </p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight text-[#243D30]">
                Kavita
              </p>
            </div>
          </div>

          {/* Locations List (Jaipur: 1, Alwar: 2) */}
          <div className="mt-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6E866D]">
              Our Shops — Jaipur (1) &amp; Alwar (2)
            </p>

            <ol className="mt-4 divide-y divide-[#DDE2D7] border-b border-[#DDE2D7]">
              {branches.map((branch) => (
                <li
                  key={branch.id}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 py-5"
                >
                  <span className="font-serif text-base italic text-[#789477]">
                    {branch.number}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold text-[#243D30]">
                        {branch.city} — {branch.name}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#789477]">
                        {branch.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-[#5D675F]">
                      {branch.address}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT: Editorial Service Enquiry Card */}
        <div className="lg:col-span-7 lg:pl-6">
          <div className="rounded-3xl border border-[#DCE1D6] bg-white p-7 shadow-xl shadow-[#243D30]/[0.06] sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#789477]">
              Quick Service Enquiry
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#243D30] sm:text-3xl">
              Send your details in seconds.
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#5D675F]">
              Choose your nearest branch and service below to alert our team
              before you visit.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#243D30] placeholder:text-[#8E968D] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
                  >
                    Phone{" "}
                    <span className="font-normal normal-case tracking-normal text-[#7A8379]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="So our branch can reply"
                    className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#243D30] placeholder:text-[#8E968D] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-branch"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
                  >
                    Nearest Branch
                  </label>
                  <select
                    id="enquiry-branch"
                    value={selectedBranchId}
                    onChange={(event) =>
                      setSelectedBranchId(event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#243D30] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
                  >
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.city} — {branch.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="enquiry-service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#243D30] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-note"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#243D30]"
                >
                  Message or Note{" "}
                  <span className="font-normal normal-case tracking-normal text-[#7A8379]">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="enquiry-note"
                  rows={3}
                  maxLength={1000}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Garment details, special fabric notes, or when you plan to visit"
                  className="mt-2 w-full resize-none rounded-xl border border-[#DCE1D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#243D30] placeholder:text-[#8E968D] transition focus:border-[#294B38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#294B38]/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#294B38] px-8 py-4 text-sm font-semibold tracking-wide text-[#FAF9F6] shadow-lg shadow-[#294B38]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E392A] hover:shadow-xl hover:shadow-[#294B38]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? "Sending enquiry..."
                      : "Send enquiry on WhatsApp"}
                  </span>
                  {!submitting && (
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  )}
                </button>

                <a
                  href={TEL_HREF}
                  className="group inline-flex items-center gap-1.5 border-b border-[#294B38]/30 pb-1 text-sm font-semibold text-[#294B38] transition-colors hover:border-[#294B38]"
                >
                  <span>Or call directly</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>

              <p className="text-xs leading-6 text-[#7A8379]">
                Shares your enquiry with our team and opens WhatsApp pre-filled
                for {DISPLAY_PHONE}. No account required.
              </p>

              {feedback && (
                <div
                  aria-live="polite"
                  className="rounded-xl border border-[#D4DEC9] bg-[#F2F5EE] px-4 py-3.5 text-xs leading-6 text-[#243D30]"
                >
                  <p className="font-semibold">
                    {feedback.savedToDatabase
                      ? "Enquiry received by Fresh Fold!"
                      : "Your WhatsApp message is ready."}
                  </p>
                  <p className="mt-1 text-[#5D675F]">
                    {feedback.savedToDatabase
                      ? "We saved your alert for the branch team. "
                      : "Please send it directly on WhatsApp below so the branch gets your alert. "}
                    If WhatsApp didn&apos;t open automatically,{" "}
                    <a
                      href={feedback.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#243D30] underline underline-offset-2 hover:text-[#1E392A]"
                    >
                      open WhatsApp here
                    </a>{" "}
                    or call {DISPLAY_PHONE}.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}