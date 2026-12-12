"use client";

import { useState } from "react";
import { Percent, MessageCircle } from "lucide-react";
import { TaxRegimeCalculator } from "@/components/TaxRegimeCalculator";
import { getWhatsAppUrl } from "@/data/raotax";

function GstCalculator() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const gstAmount =
    mode === "exclusive"
      ? (amount * rate) / 100
      : amount - amount / (1 + rate / 100);
  const netAmount = mode === "exclusive" ? amount : amount - gstAmount;
  const totalAmount = mode === "exclusive" ? amount + gstAmount : amount;

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Math.max(0, n));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Percent className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">GST Calculator (India)</h2>
          <p className="text-xs text-slate-500">
            Compute CGST + SGST / IGST for GST-exclusive or GST-inclusive invoices
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label htmlFor="gst-amount" className="block text-sm font-medium text-slate-800 mb-1.5">
              Invoice Amount (₹)
            </label>
            <input
              id="gst-amount"
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-slate-800 mb-1.5">
                GST Slab
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[5, 12, 18, 28].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRate(r)}
                    className={`rounded-lg py-2 text-sm font-semibold transition ${
                      rate === r
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {r}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800 mb-1.5">
                Calculation Type
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("exclusive")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    mode === "exclusive"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Add GST (+)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("inclusive")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    mode === "inclusive"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Remove GST (-)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-slate-950 p-5 text-white lg:col-span-5">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Net Taxable Value</span>
              <span className="font-semibold">{fmt(netAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Total GST ({rate}%)</span>
              <span className="font-semibold text-amber-400">{fmt(gstAmount)}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>CGST ({rate / 2}%) + SGST ({rate / 2}%)</span>
              <span>
                {fmt(gstAmount / 2)} + {fmt(gstAmount / 2)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-3 text-base font-bold">
              <span>Total Invoice Value</span>
              <span className="text-emerald-400">{fmt(totalAmount)}</span>
            </div>
          </div>

          <a
            href={getWhatsAppUrl("GST Registration / Return Filing Assistance")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Need Help With GST Filings?
          </a>
        </div>
      </div>
    </div>
  );
}

export default function CalculatorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Interactive Tax & Business Tools
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Free Income Tax & GST Calculators
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Estimate your tax savings and GST invoice values instantly—built directly
          into the website so clients get immediate value before connecting with our
          team.
        </p>
      </div>

      <TaxRegimeCalculator />
      <GstCalculator />
    </div>
  );
}
