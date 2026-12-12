import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/raotax";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | RAOTAX Services Pvt. Ltd.",
  description:
    "Contact RaoTax Services Pvt. Ltd. via WhatsApp, phone, or our consultation form. Offices in Jaipur, Chirawa, Guwahati, Gurugram, Mumbai & Chandigarh.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Get in Touch
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Contact & Free Consultation Request
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Have questions about ITR filing, GST compliance, company registration, or
          pricing? Message us directly on WhatsApp or submit the form below.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 id="contact-page-form-heading" className="text-xl font-bold text-slate-900 mb-5">
              Send Us a Message
            </h2>
            <ContactForm headingId="contact-page-form-heading" />
          </div>
        </div>

        {/* Direct Channels & Offices */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl bg-slate-950 p-6 text-white shadow-sm">
            <h2 className="text-lg font-bold">Instant WhatsApp Support</h2>
            <p className="mt-1 text-sm text-slate-300">
              Fastest way to share your requirement and get exact fees & document lists.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp (+91 77288 54357)
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Phone & Email</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {COMPANY.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 hover:text-slate-950"
                  >
                    <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              ))}
              {COMPANY.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 hover:text-slate-950"
                  >
                    <Mail className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-slate-600 pt-1">
                <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {COMPANY.hours}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-3">Office Locations</h2>
            <p className="text-xs text-slate-500 mb-3">HQ: {COMPANY.hqAddress}</p>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {COMPANY.offices.map((o) => (
                <div key={o.city} className="flex items-start gap-1.5 text-slate-700">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>
                    <strong>{o.city}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
