import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  FileCheck2,
  Globe2,
  Landmark,
  MapPin,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/raotax";

export const metadata: Metadata = {
  title: "Projects & Practice Areas | RAOTAX",
  description:
    "Explore RaoTax Services Pvt. Ltd. core practice areas: Taxation, Accounting, Government Tenders, and Import-Export advisory.",
};

const PRACTICE_AREAS = [
  {
    icon: FileCheck2,
    title: "Taxation & Regulatory Compliance",
    desc: "Comprehensive Income Tax Return (ITR) filings, advance tax planning, TDS/TCS quarterly compliance, capital gains advisory, and Income Tax notice representation for individuals, NRIs, and corporates.",
    highlights: [
      "Personal & Corporate ITR Filings",
      "TDS 24Q / 26Q / 27Q & Form 16",
      "Notice Replies (139(9), 143(1), 148)",
    ],
  },
  {
    icon: TrendingUp,
    title: "Accounting & Virtual CFO",
    desc: "Structured monthly bookkeeping, financial statement preparation, MIS dashboards, cash-flow forecasting, and audit-ready ledgers tailored to growing SMEs and startups.",
    highlights: [
      "Tally, Zoho Books & QuickBooks",
      "Balance Sheet & P&L Compilation",
      "Virtual CFO & Board MIS Reporting",
    ],
  },
  {
    icon: Landmark,
    title: "Government Tenders & Bid Readiness",
    desc: "End-to-end documentation, financial turnover certification, Class 3 DSC, ISO 9001 certification, MSME Udyam, and GeM/e-Procurement compliance for contractors and vendors.",
    highlights: [
      "Class 3 DSC + USB Token",
      "ISO & MSME/Udyam Certification",
      "CMA Data & Financial Statements",
    ],
  },
  {
    icon: Globe2,
    title: "Import-Export & Global Trade",
    desc: "Smooth onboarding for exporters and importers with DGFT Import Export Code (IEC), GST Letter of Undertaking (LUT), AD Code registration, and export compliance.",
    highlights: [
      "DGFT IEC Registration",
      "Annual GST LUT (RFD-11)",
      "Export Launch Compliance Kit",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div>
      {/* Clean High-Contrast Hero */}
      <section className="bg-slate-950 text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Our Practice & Capabilities
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Delivering Exceptional Results Across Taxation, Tenders & Trade
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              RaoTax Services Pvt. Ltd. partners with entrepreneurs, contractors,
              exporters, and salaried professionals across India to simplify complex
              regulatory workflows.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/services"
                className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
              >
                Explore Service Pricing
              </Link>
              <a
                href={getWhatsAppUrl("Project / Tender / Import-Export Enquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Discuss Your Project
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {PRACTICE_AREAS.map((area) => (
            <article
              key={area.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                <area.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900">{area.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.desc}</p>
              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                {area.highlights.map((h) => (
                  <li key={h} className="text-xs font-medium text-slate-700">
                    • {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* HQ Location Card (from /projects) */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                Headquarters & Regional Presence
              </div>
              <h2 className="text-xl font-bold text-slate-900">Our Location</h2>
              <p className="flex items-start gap-2 text-sm text-slate-700">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                {COMPANY.hqAddress}
              </p>
              <p className="text-xs text-slate-500">Office Hours: {COMPANY.hours}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Contact Nearest Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
