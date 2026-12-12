import type { Metadata } from "next";
import { Briefcase, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/raotax";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Careers & Jobs | Build Your Career with RAOTAX",
  description:
    "Join RaoTax Services Pvt. Ltd. — explore open roles in taxation, GST, accounting, and client advisory across Jaipur, Chirawa, Guwahati, and remote.",
};

const OPEN_ROLES = [
  {
    title: "Tax & ITR Associate",
    location: "Jaipur / Chirawa / Hybrid",
    type: "Full-Time",
    desc: "Prepare and review Income Tax Returns (ITR-1 to ITR-4), AIS/26AS reconciliations, and client tax regime comparisons.",
  },
  {
    title: "GST & TDS Compliance Executive",
    location: "Jaipur / Guwahati",
    type: "Full-Time",
    desc: "Manage monthly GSTR-1/3B filings, quarterly TDS returns (24Q/26Q), and client compliance calendars.",
  },
  {
    title: "Accounts & Tally Bookkeeper",
    location: "Chirawa / Remote",
    type: "Full-Time",
    desc: "Maintain day-to-day ledgers in Tally Prime & Zoho Books, bank reconciliations, and draft financial statements.",
  },
];

export default function JobsPage() {
  return (
    <div>
      <section className="bg-slate-950 text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Join Our Team
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Build Your Career with RAOTAX
            </h1>
            <p className="text-base text-slate-300">
              We&apos;re growing our taxation, GST, and accounting advisory teams across
              Rajasthan, Assam, and Delhi NCR.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900">Open Positions</h2>
            <div className="space-y-4">
              {OPEN_ROLES.map((role) => (
                <article
                  key={role.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{role.title}</h3>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {role.type}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">{role.desc}</p>
                  <div className="mt-4">
                    <a
                      href={getWhatsAppUrl(`Job Application: ${role.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Apply via WhatsApp →
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-100 p-6">
              <h3 className="font-bold text-slate-900">Direct HR Contact</h3>
              <div className="mt-3 flex flex-wrap gap-6 text-sm text-slate-700">
                <a
                  href={`mailto:${COMPANY.emails[0]}`}
                  className="inline-flex items-center gap-2 hover:text-slate-950"
                >
                  <Mail className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  {COMPANY.emails[0]}
                </a>
                <a
                  href="tel:+919571841155"
                  className="inline-flex items-center gap-2 hover:text-slate-950"
                >
                  <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  +91 95718 41155
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 id="jobs-apply-heading" className="text-lg font-bold text-slate-900">
                Apply Now
              </h2>
              <p className="mt-1 mb-5 text-xs text-slate-500">
                Submit your interest and mention the role you&apos;re applying for.
              </p>
              <ContactForm headingId="jobs-apply-heading" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
