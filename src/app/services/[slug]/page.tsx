import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "@/data/raotax";
import { ContactForm } from "@/components/ContactForm";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | RAOTAX" };
  return {
    title: `${service.title} (${service.price}) | RAOTAX`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to All Services
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Left Details */}
        <div className="space-y-8 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {service.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Turnaround: {service.turnaround}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {service.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                {service.price}
              </span>
              {service.priceNote && (
                <span className="text-sm text-slate-500">{service.priceNote}</span>
              )}
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {service.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(`${service.title} (${service.price})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Deliverables & Documents */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                What&apos;s Included
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <FileText className="h-5 w-5 text-amber-600" aria-hidden="true" />
                Documents Required
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 id="service-detail-form-title" className="text-lg font-bold text-slate-900">
              Request Callback for {service.title}
            </h2>
            <p className="mt-1 mb-5 text-xs text-slate-500">
              Share your contact details and our team will assist you with document
              verification and next steps.
            </p>
            <ContactForm
              defaultService={`${service.title} (${service.price})`}
              headingId="service-detail-form-title"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
