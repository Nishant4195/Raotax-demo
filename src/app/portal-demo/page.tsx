"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Lock,
  MessageCircle,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { getWhatsAppUrl } from "@/data/raotax";

interface DemoEngagement {
  id: string;
  service: string;
  fy: string;
  stage: 1 | 2 | 3 | 4;
  stages: string[];
  advisor: string;
  docs: Array<{ name: string; status: "Verified" | "Pending" }>;
}

const DEMO_DATA: DemoEngagement[] = [
  {
    id: "RT-2026-1042",
    service: "ITR Filing Service (Salaried + Capital Gains)",
    fy: "AY 2026–27",
    stage: 3,
    stages: ["Enquiry Confirmed", "Docs Verified", "Draft Shared", "Filed & ITR-V Ready"],
    advisor: "CA Desk — Jaipur",
    docs: [
      { name: "PAN & Aadhaar Card", status: "Verified" },
      { name: "Form 16 (Part A & B)", status: "Verified" },
      { name: "Broker Capital Gains P&L", status: "Verified" },
    ],
  },
  {
    id: "RT-2026-1089",
    service: "TDS Q4 Filing Service (Form 26Q)",
    fy: "Q4 FY 2025–26",
    stage: 2,
    stages: ["Enquiry Confirmed", "Docs Verified", "FVU Prepared", "TRACES Filed"],
    advisor: "Compliance Desk — Gurugram",
    docs: [
      { name: "TAN & TRACES Credentials", status: "Verified" },
      { name: "Challan CSI File", status: "Pending" },
    ],
  },
];

export default function PortalDemoPage() {
  const [selectedId, setSelectedId] = useState(DEMO_DATA[0].id);
  const active = DEMO_DATA.find((d) => d.id === selectedId) ?? DEMO_DATA[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Banner explaining this is an optional Phase 2 preview */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-bold">
                Client Portal Preview (Optional Phase 2 Capability)
              </h1>
              <p className="text-sm text-slate-700">
                Interactive concept showing how RaoTax clients can track filing
                progress and document checklists online instead of chasing updates over
                calls.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Sample Client View
          </span>
        </div>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-3">
        {DEMO_DATA.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`rounded-xl border px-4 py-2.5 text-left text-sm transition ${
              item.id === active.id
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
            }`}
          >
            <span className="block text-xs opacity-75">{item.id}</span>
            <span className="font-semibold">{item.service}</span>
          </button>
        ))}
      </div>

      {/* Portal Dashboard Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Engagement ID: {active.id} • {active.fy}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">{active.service}</h2>
            <p className="mt-1 text-sm text-slate-600">Assigned Team: {active.advisor}</p>
          </div>
          <a
            href={getWhatsAppUrl(`Status check for ${active.id} (${active.service})`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Message Advisor on WhatsApp
          </a>
        </div>

        {/* Progress Stepper */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-4">Live Filing Progress</h3>
          <div className="grid gap-3 sm:grid-cols-4">
            {active.stages.map((label, idx) => {
              const stepNum = idx + 1;
              const done = stepNum <= active.stage;
              return (
                <div
                  key={label}
                  className={`rounded-xl border p-4 ${
                    done
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Step {stepNum}</span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-2 text-sm font-semibold">{label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Document Checklist */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <FileCheck2 className="h-4 w-4 text-amber-600" aria-hidden="true" />
              Document Checklist
            </h3>
            <ul className="mt-4 space-y-3">
              {active.docs.map((doc) => (
                <li
                  key={doc.name}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-800">{doc.name}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      doc.status === "Verified"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {doc.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <UploadCloud className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold text-slate-900">
              Secure Document Vault (Phase 2)
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              In the full portal build, clients can upload encrypted PDFs/images directly
              here and receive instant WhatsApp confirmation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
