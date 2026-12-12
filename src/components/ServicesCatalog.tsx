"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  PhoneCall,
  Search,
} from "lucide-react";
import {
  SERVICES,
  ServiceCategory,
  getWhatsAppUrl,
} from "@/data/raotax";
import { EnquiryDialog } from "@/components/EnquiryDialog";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Tax & ITR Filing",
  "GST & Compliance",
  "Business Setup",
  "CFO & Accounting",
  "Tools & Advisory",
];

export function ServicesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");
  const [query, setQuery] = useState("");
  const [activeServiceTitle, setActiveServiceTitle] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesCat =
        selectedCategory === "All" || s.category === selectedCategory;
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service Categories">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <search className="relative w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              Search services
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ITR, GST, LLP, FSSAI..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-2 focus:outline-slate-900/20"
            />
          </search>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-6 text-sm text-slate-600">
        Showing <strong className="text-slate-900">{filtered.length}</strong>{" "}
        {filtered.length === 1 ? "service" : "services"}
        {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}.
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching services found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search or contact us on WhatsApp for a custom requirement.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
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

                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  <Link href={`/services/${service.slug}`} className="hover:underline">
                    {service.title}
                  </Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <div className="mt-4 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-1">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-lg bg-slate-50 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Key Documents
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {service.documents.join(" • ")}
                  </p>
                </div>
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
                    className="text-xs font-semibold text-slate-700 underline underline-offset-2 hover:text-slate-950"
                  >
                    Full Details
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={getWhatsAppUrl(`${service.title} (${service.price})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveServiceTitle(`${service.title} (${service.price})`)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                    Callback
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <EnquiryDialog
        open={Boolean(activeServiceTitle)}
        serviceTitle={activeServiceTitle ?? ""}
        onClose={() => setActiveServiceTitle(null)}
      />
    </div>
  );
}
