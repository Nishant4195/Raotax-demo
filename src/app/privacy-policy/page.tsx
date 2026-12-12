import type { Metadata } from "next";
import { COMPANY } from "@/data/raotax";

export const metadata: Metadata = {
  title: "Privacy Policy | RAOTAX Services Pvt. Ltd.",
  description: `Privacy Policy for ${COMPANY.legalName} — how we collect, use, and protect client financial and tax information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 space-y-6">
        <div className="border-b border-slate-100 pb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Legal & Compliance
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Data Controller: {COMPANY.legalName} • Last Updated: 2026
          </p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
          <p>
            When you submit an enquiry form, request a tax consultation, or engage{" "}
            {COMPANY.legalName} for taxation, GST, or registration services, we may
            collect your name, phone/WhatsApp number, email address, city, and
            necessary statutory documents (such as PAN, Form 16, GSTIN, or KYC
            records) solely to deliver the requested professional service.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly for preparing and filing statutory
            returns, responding to your consultation enquiries, issuing official
            communications, and complying with applicable Indian tax and corporate
            laws. We never sell or rent client data to third parties.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">
            3. Data Security & Confidentiality
          </h2>
          <p>
            All client records are handled confidentially by authorized RaoTax
            personnel. For questions or data removal requests, please contact us at{" "}
            <a
              href={`mailto:${COMPANY.emails[0]}`}
              className="font-semibold text-slate-900 underline"
            >
              {COMPANY.emails[0]}
            </a>{" "}
            or{" "}
            <a
              href={`mailto:${COMPANY.emails[1]}`}
              className="font-semibold text-slate-900 underline"
            >
              {COMPANY.emails[1]}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
