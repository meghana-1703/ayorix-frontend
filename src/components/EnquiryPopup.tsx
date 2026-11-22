
"use client";

import { useEffect, useState } from "react";
import { X, ArrowUpRight, MessageCircle } from "lucide-react";

export default function EnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("ayorix-enquiry-dismissed")) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
   }, 3500);

    return () => window.clearTimeout(timer);
  }, []);

  const closePopup = () => {
    sessionStorage.setItem("ayorix-enquiry-dismissed", "true");
    setIsOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const business = formData.get("business");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const requirements = formData.get("requirements");

    const message = `Hello AYORIX Digital Solutions,

I would like to make an enquiry.

Name: ${name}
Business Name: ${business}
Mobile Number: ${phone}
Interested Service: ${service}
Project Requirements: ${requirements || "Not specified"}

Please contact me regarding my enquiry.`;

    const whatsappUrl = `https://wa.me/917671881782?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    closePopup();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-x-hidden bg-black/55 px-3 py-4 backdrop-blur-[5px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
       className="relative max-h-[85dvh] w-full max-w-[490px] min-w-0 overflow-x-hidden overflow-y-auto scrollbar-hide rounded-2xl border border-[#EAE7F1] bg-white p-5 shadow-2xl sm:max-h-[90vh] sm:p-8">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close enquiry form"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE7F1] text-[#777780] transition-all hover:border-[#7950D8] hover:bg-[#F6F2FC] hover:text-[#7950D8]"
        >
          <X size={18} />
        </button>

        <div className="mb-6 min-w-0 pr-8">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7950D8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7950D8]" />
            Let's get started
          </span>

          <h2
            id="enquiry-title"
            className="break-words text-2xl font-semibold tracking-tight text-[#17171D] sm:text-[28px]"
          >
            Have a project in mind?
          </h2>

          <p className="mt-2 text-[13px] leading-6 text-[#777780]">
            Tell us a little about your requirements. Let's discuss how we can
            help your business grow.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 space-y-4">
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="mb-1.5 block text-[11px] font-medium text-[#44444D]">
                Your Name *
              </label>
              <input
                required
                name="name"
                type="text"
                placeholder="Enter your name"
                className="h-11 min-w-0 w-full rounded-lg border border-[#E7E5EC] bg-[#FCFCFD] px-3 text-[12px] text-[#17171D] outline-none transition focus:border-[#7950D8]"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-1.5 block text-[11px] font-medium text-[#44444D]">
                Business Name *
              </label>
              <input
                required
                name="business"
                type="text"
                placeholder="Your business name"
                className="h-11 min-w-0 w-full rounded-lg border border-[#E7E5EC] bg-[#FCFCFD] px-3 text-[12px] text-[#17171D] outline-none transition focus:border-[#7950D8]"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label className="mb-1.5 block text-[11px] font-medium text-[#44444D]">
              Mobile Number *
            </label>
            <input
              required
              name="phone"
              type="tel"
              inputMode="numeric"
              pattern="[0-9+\s-]{10,15}"
              placeholder="Enter your mobile number"
              className="h-11 min-w-0 w-full rounded-lg border border-[#E7E5EC] bg-[#FCFCFD] px-3 text-[12px] text-[#17171D] outline-none transition focus:border-[#7950D8]"
            />
          </div>

          <div className="min-w-0">
            <label className="mb-1.5 block text-[11px] font-medium text-[#44444D]">
              Interested Service *
            </label>
            <select
              required
              name="service"
              defaultValue=""
              className="h-11 min-w-0 w-full rounded-lg border border-[#E7E5EC] bg-[#FCFCFD] px-3 text-[12px] text-[#777780] outline-none transition focus:border-[#7950D8]"
            >
              <option value="" disabled>
                Select a service
              </option>
              <option>Business Website</option>
              <option>Corporate Website</option>
              <option>Portfolio Website</option>
              <option>Web Application</option>
              <option>UI / UX Design</option>
              <option>SEO</option>
              <option>Other</option>
            </select>
          </div>

          <div className="min-w-0">
            <label className="mb-1.5 block text-[11px] font-medium text-[#44444D]">
              Project Requirements
              <span className="ml-1 font-normal text-[#9999A2]">
                (Optional)
              </span>
            </label>
            <textarea
              name="requirements"
              rows={3}
              placeholder="Briefly describe what you're looking for..."
              className="min-w-0 w-full resize-none rounded-lg border border-[#E7E5EC] bg-[#FCFCFD] px-3 py-3 text-[12px] text-[#17171D] outline-none transition placeholder:text-[#A0A0A8] focus:border-[#7950D8]"
            />
          </div>

          <button
            type="submit"
            className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#7950D8] px-2 text-center text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#6840C2]"
          >
            <MessageCircle size={16} />
            Send Enquiry on WhatsApp
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          <p className="text-center text-[10px] text-[#9999A2]">
            Your enquiry will open directly in WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
}
