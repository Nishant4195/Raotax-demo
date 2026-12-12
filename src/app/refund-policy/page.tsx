import type { Metadata } from "next";
import { COMPANY } from "@/data/raotax";

export const metadata: Metadata = {
  title: "Service & Refund Policy | RAOTAX Services Pvt. Ltd.",
  description: `Service cancellation and refund policy for ${COMPANY.legalName} taxation, accounting, and registration services.`,
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 space-y-6">
        <div className="border-b border-slate-100 pb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Client Terms
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Service & Refund Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {COMPANY.legalName} • Professional Advisory & Compliance Services
          </p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">
            1. Transparent Pre-Engagement Confirmation
          </h2>
          <p>
            We confirm exact professional fees, government fee estimates (where
            applicable), and required documents with you via WhatsApp or email before
            commencing any filing or registration work.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">
            2. Cancellation & Refund Eligibility
          </h2>
          <p>
            If you cancel a service request before our team begins document
            verification or portal filing, any advance fee paid is eligible for a full
            refund within 5–7 business days. Once statutory filings, government
            challans, or DSC/portal submissions have been processed, government fees
            and completed professional work are non-refundable.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">3. Support & Queries</h2>
          <p>
            For any billing or service concerns, write to{" "}
            <a
              href={`mailto:${COMPANY.emails[1]}`}
              className="font-semibold text-slate-900 underline"
            >
              {COMPANY.emails[1]}
            </a>{" "}
            or call{" "}
            <a
              href="tel:+917728854357"
              className="font-semibold text-slate-900 underline"
            >
              +91 77288 54357
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
