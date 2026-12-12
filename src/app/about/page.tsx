import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, MapPin, ShieldCheck, Users } from "lucide-react";
import { COMPANY } from "@/data/raotax";

export const metadata: Metadata = {
  title: "About Us | RAOTAX Services Pvt. Ltd.",
  description:
    "Get to know RaoTax Services Private Limited — our values, what we offer, why clients choose us, and our pan-India office network.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Get to Know Us
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          About RAOTAX SERVICES PRIVATE LIMITED
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          At RaoTax, we navigate the complex landscape of taxation, accounting, and
          regulatory compliance so individuals, startups, and established enterprises
          can operate with confidence and clarity.
        </p>
      </div>

      {/* 4 Core Blocks */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <Users className="h-6 w-6 text-amber-600" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">Who We Are</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            RaoTax Services Pvt. Ltd. is a multidisciplinary taxation, accounting, and
            business advisory firm serving clients across Jaipur, Chirawa, Guwahati,
            Gurugram, Mumbai, Pune, Chandigarh, and online pan-India.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <ShieldCheck className="h-6 w-6 text-emerald-600" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">Our Values</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Integrity, upfront transparent pricing, strict confidentiality of client
            financial records, and proactive communication before every statutory
            deadline.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <Award className="h-6 w-6 text-amber-600" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">What We Offer</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              ITR Filing, Advance Tax Planning & Notice Replies
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              GST, TDS/TCS, ESIC, EPFO & Annual ROC Retainers
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              LLP, OPC, Partnership, FSSAI, ISO, DSC & Trademark Setup
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Monthly Bookkeeping & Virtual CFO Advisory
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">Why Choose Us</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            With 1,200+ consultations completed and a 4.9/5 client rating, we combine
            personal human accountability with fast digital workflows via WhatsApp and
            dedicated advisory desks.
          </p>
          <div className="mt-5">
            <Link
              href="/services"
              className="text-sm font-semibold text-slate-900 underline underline-offset-4 hover:text-amber-700"
            >
              Browse All Services & Pricing →
            </Link>
          </div>
        </section>
      </div>

      {/* Pan-India Office Network */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Our Pan-India Presence</h2>
        <p className="mt-1 text-sm text-slate-600">
          Serving clients locally across 6 regional hubs and remotely across all Indian
          states.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY.offices.map((office) => (
            <div
              key={office.city}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              <div>
                <p className="font-bold text-slate-900">{office.city}</p>
                <p className="text-xs text-slate-600">{office.state}</p>
                <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                  {office.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
