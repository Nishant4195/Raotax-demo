"use client";

import { useMemo, useState } from "react";
import { Calculator, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/data/raotax";

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

function calcNewRegimeTax(grossIncome: number, isSalaried: boolean): number {
  const stdDed = isSalaried ? 75000 : 0;
  const taxable = Math.max(0, grossIncome - stdDed);

  // FY 2025-26 / AY 2026-27 New Regime slabs
  let tax = 0;
  if (taxable > 2400000) {
    tax += (taxable - 2400000) * 0.3;
    tax += 400000 * 0.25;
    tax += 400000 * 0.2;
    tax += 400000 * 0.15;
    tax += 400000 * 0.1;
    tax += 400000 * 0.05;
  } else if (taxable > 2000000) {
    tax += (taxable - 2000000) * 0.25 + 400000 * 0.2 + 400000 * 0.15 + 400000 * 0.1 + 400000 * 0.05;
  } else if (taxable > 1600000) {
    tax += (taxable - 1600000) * 0.2 + 400000 * 0.15 + 400000 * 0.1 + 400000 * 0.05;
  } else if (taxable > 1200000) {
    tax += (taxable - 1200000) * 0.15 + 400000 * 0.1 + 400000 * 0.05;
  } else if (taxable > 800000) {
    tax += (taxable - 800000) * 0.1 + 400000 * 0.05;
  } else if (taxable > 400000) {
    tax += (taxable - 400000) * 0.05;
  }

  // Section 87A rebate up to ₹12,00,000 taxable income
  if (taxable <= 1200000) {
    tax = 0;
  }

  return Math.round(tax * 1.04); // 4% Health & Education Cess
}

function calcOldRegimeTax(
  grossIncome: number,
  isSalaried: boolean,
  deductions80C: number,
  deductions80D: number,
  hraOrHomeLoan: number
): number {
  const stdDed = isSalaried ? 50000 : 0;
  const totalDed =
    stdDed +
    Math.min(150000, Math.max(0, deductions80C)) +
    Math.min(100000, Math.max(0, deductions80D)) +
    Math.max(0, hraOrHomeLoan);

  const taxable = Math.max(0, grossIncome - totalDed);

  let tax = 0;
  if (taxable > 1000000) {
    tax += (taxable - 1000000) * 0.3 + 500000 * 0.2 + 250000 * 0.05;
  } else if (taxable > 500000) {
    tax += (taxable - 500000) * 0.2 + 250000 * 0.05;
  } else if (taxable > 250000) {
    tax += (taxable - 250000) * 0.05;
  }

  // Section 87A rebate up to ₹5,00,000 taxable income
  if (taxable <= 500000) {
    tax = 0;
  }

  return Math.round(tax * 1.04);
}

export function TaxRegimeCalculator() {
  const [income, setIncome] = useState(1450000);
  const [isSalaried, setIsSalaried] = useState(true);
  const [sec80C, setSec80C] = useState(150000);
  const [sec80D, setSec80D] = useState(25000);
  const [hraLoan, setHraLoan] = useState(120000);

  const result = useMemo(() => {
    const newTax = calcNewRegimeTax(income, isSalaried);
    const oldTax = calcOldRegimeTax(income, isSalaried, sec80C, sec80D, hraLoan);
    const savings = Math.abs(oldTax - newTax);
    const recommended = newTax <= oldTax ? "New Regime" : "Old Regime";
    return { newTax, oldTax, savings, recommended };
  }, [income, isSalaried, sec80C, sec80D, hraLoan]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Old vs. New Tax Regime Calculator
            </h3>
            <p className="text-xs text-slate-500">
              Instant FY 2025–26 (AY 2026–27) comparison with 4% cess
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Free Interactive Tool
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-4 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="calc-income" className="text-sm font-medium text-slate-800">
                Annual Gross Income (₹)
              </label>
              <span className="text-sm font-bold text-slate-900">{formatINR(income)}</span>
            </div>
            <input
              id="calc-income"
              type="range"
              min={300000}
              max={5000000}
              step={50000}
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>₹3L</span>
              <span>₹15L</span>
              <span>₹30L</span>
              <span>₹50L</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <input
              id="calc-salaried"
              type="checkbox"
              checked={isSalaried}
              onChange={(e) => setIsSalaried(e.target.checked)}
              className="h-4 w-4 rounded accent-slate-900"
            />
            <label htmlFor="calc-salaried" className="text-sm font-medium text-slate-700">
              Salaried Individual (includes ₹75k New / ₹50k Old Standard Deduction)
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div>
              <label htmlFor="calc-80c" className="block text-xs font-medium text-slate-700 mb-1">
                Sec 80C (Max ₹1.5L)
              </label>
              <input
                id="calc-80c"
                type="number"
                min={0}
                max={150000}
                step={5000}
                value={sec80C}
                onChange={(e) => setSec80C(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="calc-80d" className="block text-xs font-medium text-slate-700 mb-1">
                Sec 80D Health Ins.
              </label>
              <input
                id="calc-80d"
                type="number"
                min={0}
                max={100000}
                step={5000}
                value={sec80D}
                onChange={(e) => setSec80D(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="calc-hra" className="block text-xs font-medium text-slate-700 mb-1">
                HRA / Home Loan Int.
              </label>
              <input
                id="calc-hra"
                type="number"
                min={0}
                step={10000}
                value={hraLoan}
                onChange={(e) => setHraLoan(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-950 p-5 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Recommended Option
            </p>
            <p className="mt-1 text-2xl font-bold">{result.recommended}</p>
            <p className="mt-1 text-sm text-slate-300">
              You save{" "}
              <span className="font-bold text-emerald-400">
                {formatINR(result.savings)}
              </span>{" "}
              in annual tax.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4">
              <div className="rounded-lg bg-slate-900 p-3">
                <p className="text-xs text-slate-400">New Regime Tax</p>
                <p className="mt-0.5 text-lg font-bold text-white">
                  {formatINR(result.newTax)}
                </p>
              </div>
              <div className="rounded-lg bg-slate-900 p-3">
                <p className="text-xs text-slate-400">Old Regime Tax</p>
                <p className="mt-0.5 text-lg font-bold text-white">
                  {formatINR(result.oldTax)}
                </p>
              </div>
            </div>
          </div>

          <a
            href={getWhatsAppUrl(
              `Tax Regime Comparison (Income: ${formatINR(income)}, Recommended: ${result.recommended})`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            File ITR with RaoTax (₹999)
          </a>
        </div>
      </div>
    </div>
  );
}
