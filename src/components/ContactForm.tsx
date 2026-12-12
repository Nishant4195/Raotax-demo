"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { COMPANY, SERVICES, getWhatsAppUrl } from "@/data/raotax";

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
  headingId?: string;
}

export function ContactForm({
  defaultService = "",
  compact = false,
  headingId,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Jaipur");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateField(field: string, value: string): string {
    if (field === "name" && value.trim().length < 2) {
      return "Please enter your full name.";
    }
    if (field === "phone" && value.trim().replace(/\D/g, "").length < 10) {
      return "Please enter a valid 10-digit phone or WhatsApp number.";
    }
    if (
      field === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ) {
      return "Please enter a valid email address.";
    }
    return "";
  }

  function handleBlur(field: string, value: string) {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    const nameErr = validateField("name", name);
    const phoneErr = validateField("phone", phone);
    const emailErr = validateField("email", email);

    if (nameErr) newErrors.name = nameErr;
    if (phoneErr) newErrors.phone = phoneErr;
    if (emailErr) newErrors.email = emailErr;

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const firstInvalidKey = Object.keys(newErrors)[0];
      const el = document.getElementById(`contact-${firstInvalidKey}`);
      el?.focus();
      return;
    }

    setSubmitted(true);
  }

  const whatsAppSummary = `Hello RaoTax, I am ${name || "a prospective client"} from ${city}. Phone: ${phone || "N/A"}. ${
    service ? `Service: ${service}. ` : ""
  }${message ? `Details: ${message}` : ""}`;

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-slate-900"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">
              Enquiry Received — Thank You, {name}!
            </h3>
            <p className="text-sm text-slate-700">
              Our tax & compliance team will reach out to{" "}
              <span className="font-medium">{phone}</span> /{" "}
              <span className="font-medium">{email}</span> within 2 business hours.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                  whatsAppSummary
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Directly on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      className="space-y-4"
    >
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Full Name <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: "" }));
            }}
            onBlur={() => handleBlur("name", name)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="e.g., Rajesh Kumar"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1 text-xs font-medium text-rose-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Phone / WhatsApp <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            onBlur={() => handleBlur("phone", phone)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="+91 98765 43210"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1 text-xs font-medium text-rose-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Email Address <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            onBlur={() => handleBlur("email", email)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1 text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-city"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            City / Office Preference
          </label>
          <select
            id="contact-city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
          >
            <option value="Jaipur">Jaipur</option>
            <option value="Chirawa / Jhunjhunu">Chirawa / Jhunjhunu</option>
            <option value="Guwahati / Dispur">Guwahati / Dispur</option>
            <option value="Gurugram / Delhi NCR">Gurugram / Delhi NCR</option>
            <option value="Mumbai / Pune">Mumbai / Pune</option>
            <option value="Chandigarh / Punjab">Chandigarh / Punjab</option>
            <option value="Other Indian City (Online)">Other Indian City (Online)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-service"
          className="block text-sm font-medium text-slate-800 mb-1.5"
        >
          Service Required
        </label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
        >
          <option value="">Select a service (optional)</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={`${s.title} (${s.price})`}>
              {s.title} — {s.price}
            </option>
          ))}
        </select>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            How can we help?
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your ITR, GST, registration, or consultation requirement..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-2 focus:outline-slate-900/20"
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Request Free Callback
        </button>
        <a
          href={getWhatsAppUrl(service || "Tax & Accounting Enquiry")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Instead
        </a>
      </div>
    </form>
  );
}
