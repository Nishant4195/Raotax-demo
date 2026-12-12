import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";
import { COMPANY, SERVICES, TESTIMONIALS, getWhatsAppUrl } from "@/data/raotax";
import { ContactForm } from "@/components/ContactForm";
import { TaxRegimeCalculator } from "@/components/TaxRegimeCalculator";

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.popular).slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.14),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                RaoTax Services Pvt. Ltd. • Pan-India Tax & Compliance
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                Expert Taxation, Accounting &{" "}
                <span className="text-amber-400">Compliance Solutions</span> Built
                for Clarity.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From ITR filing (starting ₹999) and quarterly TDS/GST compliance to
                company incorporation, government tenders, and Virtual CFO advisory—get
                transparent pricing and dedicated expert support without the guesswork.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300"
                >
                  Explore Services & Pricing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl("Tax & Accounting Consultation")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/portal-demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
                >
                  Preview Client Portal
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-4">
                {COMPANY.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                    <p className="text-xs text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Quick Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl">
                <div className="mb-4">
                  <h2 id="hero-callback-heading" className="text-lg font-bold text-slate-900">
                    Request a Free Tax Callback
                  </h2>
                  <p className="text-xs text-slate-500">
                    Share your requirement—our Jaipur / Gurugram / Guwahati desk will call
                    you back or connect on WhatsApp.
                  </p>
                </div>
                <ContactForm compact headingId="hero-callback-heading" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Transparent Fixed Pricing
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Popular Tax, Compliance & Setup Services
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Clear deliverables, required documents, and upfront costs—enquire directly on
              WhatsApp or request a callback. No complicated checkout needed.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            View All {SERVICES.length} Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {service.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.turnaround}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  <Link href={`/services/${service.slug}`} className="hover:underline">
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <span className="text-2xl font-extrabold text-slate-900">
                      {service.price}
                    </span>
                    {service.priceNote && (
                      <span className="ml-1.5 text-xs text-slate-500">
                        {service.priceNote}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-2"
                  >
                    View Details
                  </Link>
                </div>

                <a
                  href={getWhatsAppUrl(`${service.title} (${service.price})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Calculator Showcase */}
      <section className="border-y border-slate-200 bg-slate-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Interactive FinTech Tools
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Compare Your Tax Liability in Seconds
              </h2>
            </div>
            <Link
              href="/calculators"
              className="text-sm font-semibold text-slate-800 hover:underline"
            >
              Open All Calculators (GST, Advance Tax) →
            </Link>
          </div>
          <TaxRegimeCalculator />
        </div>
      </section>

      {/* How It Works & Practice Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Simple 3-Step Workflow
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How RaoTax Works With You
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Whether you are a salaried professional in Jaipur, a startup in Gurugram,
              or a government contractor in Guwahati, our onboarding takes under 5 minutes.
            </p>

            <ol className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-amber-400">
                  1
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Choose a Service & Connect on WhatsApp or Form
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Review transparent fees and required documents upfront, then message us
                    with one click.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-amber-400">
                  2
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Share Documents Securely
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Our dedicated specialist verifies your Form 16, GST invoices, or KYC
                    and prepares your computation.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-amber-400">
                  3
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Review, File & Receive Acknowledgement
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    We file only after your approval and share official acknowledgements,
                    certificates, and year-round support.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* 4 Practice Pillars from /projects */}
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: FileCheck2,
                title: "Taxation & Notices",
                desc: "ITR filing, capital gains, advance tax planning, and income tax notice replies.",
              },
              {
                icon: TrendingUp,
                title: "Accounting & Virtual CFO",
                desc: "Monthly bookkeeping, financial statements, MIS reporting, and TDS compliance.",
              },
              {
                icon: Building2,
                title: "Government Tenders",
                desc: "DSC Class 3, ISO certification, MSME/Udyam, financial statements, and bid readiness.",
              },
              {
                icon: ShieldCheck,
                title: "Import-Export & Setup",
                desc: "DGFT IEC, GST LUT filing, LLP/OPC/Partnership setup, ESIC, EPFO & FSSAI.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <pillar.icon className="h-6 w-6 text-amber-600" aria-hidden="true" />
                <h3 className="mt-3 font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Client Stories
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Trusted by Individuals, Startups & Businesses
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <div>
                  <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-slate-200 pt-3">
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
