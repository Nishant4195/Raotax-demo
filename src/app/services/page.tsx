import type { Metadata } from "next";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services & Transparent Pricing | RAOTAX",
  description:
    "Explore all taxation, ITR filing, GST compliance, business registration, Virtual CFO, and advisory services offered by RaoTax Services Pvt. Ltd.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Complete Service Directory
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Services, Deliverables & Transparent Pricing
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Browse our fixed-fee tax, compliance, registration, and CFO services. No
          shopping carts or hidden fees—connect directly via WhatsApp or request a
          callback to get started.
        </p>
      </div>

      <ServicesCatalog />
    </div>
  );
}
