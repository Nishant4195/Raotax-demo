import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/raotax";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-sm font-bold text-slate-950">
                RT
              </span>
              <div>
                <p className="text-base font-bold text-white">{COMPANY.name}</p>
                <p className="text-xs text-slate-400">{COMPANY.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {COMPANY.legalName} provides end-to-end taxation, GST, business
              registrations, government tender compliance, import-export, and
              Virtual CFO services across India.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp: +91 77288 54357
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services & Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-amber-400 transition-colors">
                  All Services & Pricing
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-amber-400 transition-colors">
                  Old vs New Tax Calculator
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-amber-400 transition-colors">
                  Projects & Practice Areas
                </Link>
              </li>
              <li>
                <Link href="/portal-demo" className="hover:text-amber-400 transition-colors">
                  Client Portal Preview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  About RaoTax
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-amber-400 transition-colors">
                  Careers / Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Offices
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY.offices.map((office) => (
                <li key={office.city} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-white">{office.city}</strong>{" "}
                    <span className="text-slate-400">({office.state})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COMPANY.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 hover:text-amber-400 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              ))}
              {COMPANY.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 hover:text-amber-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    {email}
                  </a>
                </li>
              ))}
              <li className="pt-1 text-xs text-slate-400">
                HQ: {COMPANY.hqAddress}
                <br />
                Hours: {COMPANY.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 {COMPANY.legalName} — All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Service & Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
