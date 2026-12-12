export type ServiceCategory =
  | "Tax & ITR Filing"
  | "GST & Compliance"
  | "Business Setup"
  | "CFO & Accounting"
  | "Tools & Advisory";

export interface ServiceItem {
  slug: string;
  title: string;
  category: ServiceCategory;
  price: string;
  priceNote?: string;
  turnaround: string;
  popular?: boolean;
  summary: string;
  deliverables: string[];
  documents: string[];
}

export const COMPANY = {
  name: "RAOTAX",
  legalName: "RaoTax Services Pvt. Ltd.",
  tagline: "Trusted Solutions for You",
  hqAddress: "RaoTax Services Pvt. Ltd., Chirawa, Jhunjhunu, Rajasthan 333026",
  hours: "Mon – Fri: 9:00 AM – 6:00 PM IST",
  phones: ["+91 77288 54357", "+91 95718 41155", "+91 95880 36242"],
  whatsappNumber: "917728854357",
  emails: ["info@raotax.com", "support@raotax.com"],
  offices: [
    { city: "Jaipur", state: "Rajasthan", role: "Regional Hub" },
    { city: "Chirawa & Pilani", state: "Rajasthan (333026)", role: "Headquarters" },
    { city: "Guwahati & Dispur", state: "Assam", role: "Northeast Desk (9588036242)" },
    { city: "Gurugram", state: "Haryana / NCR", role: "Corporate Desk" },
    { city: "Mumbai & Pune", state: "Maharashtra", role: "Advisory Desk" },
    { city: "Chandigarh", state: "Punjab / UT", role: "Regional Desk" },
  ],
  stats: [
    { label: "Tax Consultations", value: "1,200+" },
    { label: "Client Rating", value: "4.9 / 5" },
    { label: "Service Offerings", value: "40+" },
    { label: "Cities Served", value: "10+" },
  ],
};

export function getWhatsAppUrl(subject?: string): string {
  const message = subject
    ? `Hello RaoTax team, I visited your website and would like details & assistance regarding: ${subject}.`
    : "Hello RaoTax team, I visited your website and would like help with taxation / accounting services.";
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TESTIMONIALS = [
  {
    name: "Clarice Turner",
    role: "Small Business Owner",
    quote:
      "RaoTax made our annual tax planning and compliance effortless. Their team explained every deduction clearly and filed everything ahead of the deadline.",
  },
  {
    name: "Vijay Yadav",
    role: "Founder & Consultant",
    quote:
      "Prompt, transparent, and dependable. From GST filings to ITR advisory, RaoTax handles our numbers so we can focus on growing our business.",
  },
  {
    name: "Ananya Sharma",
    role: "E-Commerce Director, Jaipur",
    quote:
      "Switching our monthly bookkeeping and TDS compliance to RaoTax saved us hours every month and eliminated late-fee penalties completely.",
  },
];

export const SERVICES: ServiceItem[] = [
  // Tax & ITR Filing
  {
    slug: "itr-filing-service",
    title: "ITR Filing Service",
    category: "Tax & ITR Filing",
    price: "₹999",
    priceNote: "Starting price",
    turnaround: "24 – 48 Hours",
    popular: true,
    summary:
      "End-to-end Income Tax Return preparation and e-filing for salaried individuals, freelancers, and professionals with maximum eligible deductions.",
    deliverables: [
      "Form 16 & AIS/TIS reconciliation",
      "Old vs New regime tax optimization",
      "ITR e-filing & e-verification guidance",
      "Acknowledgement (ITR-V) copy",
    ],
    documents: ["PAN & Aadhaar", "Form 16 / Salary Slips", "Bank Interest & 26AS/AIS", "80C/80D Investment Proofs"],
  },
  {
    slug: "itr-filing-concierge-service",
    title: "ITR Filing Concierge Service",
    category: "Tax & ITR Filing",
    price: "₹2,499",
    priceNote: "Dedicated CA support",
    turnaround: "Same Day Priority",
    summary:
      "Priority 1-on-1 CA-assisted ITR filing for multi-source income, F&O, rental properties, and foreign asset disclosures.",
    deliverables: [
      "Dedicated tax expert consultation",
      "Multi-income & capital gains computation",
      "AIS/TIS mismatch resolution",
      "Post-filing notice protection review",
    ],
    documents: ["PAN & Aadhaar", "Form 16 / P&L Statements", "Broker Tax P&L", "Bank Statements"],
  },
  {
    slug: "advance-tax-planning-service",
    title: "Advance Tax Planning Service",
    category: "Tax & ITR Filing",
    price: "₹1,999",
    priceNote: "Per quarter / annual plan",
    turnaround: "2 – 3 Business Days",
    popular: true,
    summary:
      "Proactive quarterly advance tax computation and legal tax-saving roadmap to avoid Section 234B/234C interest penalties.",
    deliverables: [
      "Quarterly advance tax liability schedule",
      "Challan 280 preparation & payment support",
      "Deduction & exemption optimization plan",
    ],
    documents: ["Estimated Annual Income", "TDS Certificates", "Current Investment Summary"],
  },
  {
    slug: "capital-gains-tax-advisory-service",
    title: "Capital Gains Tax Advisory Service",
    category: "Tax & ITR Filing",
    price: "₹2,499",
    priceNote: "Stocks, MF & Property",
    turnaround: "2 – 4 Business Days",
    summary:
      "Accurate short-term and long-term capital gains calculation for equity, mutual funds, crypto, and real estate transactions.",
    deliverables: [
      "Indexation & grandfathering computation",
      "Section 54 / 54F exemption planning",
      "Complete Schedule CG preparation",
    ],
    documents: ["Broker Capital Gains Statement", "Property Sale/Purchase Deeds", "Stamp Duty Receipts"],
  },
  {
    slug: "income-tax-notice-reply-service",
    title: "Income Tax Notice Reply Service",
    category: "Tax & ITR Filing",
    price: "₹2,999",
    priceNote: "Case-dependent",
    turnaround: "24 – 72 Hours",
    summary:
      "Expert drafting and online portal submission for Section 139(9), 143(1), 148, or high-value transaction compliance notices.",
    deliverables: [
      "Notice & demand analysis",
      "Legal response drafting by tax specialist",
      "Portal submission & tracking",
    ],
    documents: ["Notice PDF / DIN", "Filed ITR & Computation", "Supporting Bank/Income Proofs"],
  },
  {
    slug: "personalised-tax-regime-comparison-service",
    title: "Personalised Tax Regime Comparison",
    category: "Tax & ITR Filing",
    price: "₹799",
    turnaround: "24 Hours",
    summary:
      "Detailed side-by-side analysis of Old vs New Tax Regime tailored to your salary structure, HRA, home loan, and deductions.",
    deliverables: [
      "Side-by-side tax liability report",
      "Salary restructuring suggestions",
      "15-minute review call",
    ],
    documents: ["CTC / Salary Structure", "Current Deductions & Rent Receipts"],
  },
  {
    slug: "pan-reactivation-service",
    title: "PAN Reactivation & Aadhaar Linking",
    category: "Tax & ITR Filing",
    price: "₹999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Restore inoperative PAN cards, resolve PAN-Aadhaar demographic mismatches, and handle fee challan submissions.",
    deliverables: [
      "PAN status & mismatch diagnosis",
      "Challan & portal linking request",
      "Reactivation follow-up",
    ],
    documents: ["PAN Copy", "Aadhaar Card", "Mobile linked with Aadhaar"],
  },

  // GST & Compliance
  {
    slug: "tds-q4-filing-service",
    title: "TDS Q4 Filing Service",
    category: "GST & Compliance",
    price: "₹2,999",
    priceNote: "Up to 50 deductees",
    turnaround: "2 – 3 Business Days",
    popular: true,
    summary:
      "Accurate Q4 TDS return preparation (Form 24Q, 26Q, 27Q), challan verification, and Form 16/16A generation.",
    deliverables: [
      "FVU file generation & TRACES upload",
      "Challan & PAN validation",
      "Form 16 / 16A download assistance",
    ],
    documents: ["TAN & TRACES Login", "TDS Challans", "Deductee PAN & Payment Sheet"],
  },
  {
    slug: "tds-return-filing-service",
    title: "Quarterly TDS Return Filing",
    category: "GST & Compliance",
    price: "₹1,999",
    priceNote: "Per quarter",
    turnaround: "2 Business Days",
    summary:
      "Timely quarterly TDS/TCS compliance for businesses, employers, and property buyers (Form 26QB).",
    deliverables: [
      "Quarterly 24Q / 26Q / 27Q filing",
      "Default check & CSI verification",
      "Filing acknowledgement",
    ],
    documents: ["TAN Credentials", "Monthly Deduction Register", "Paid Challans"],
  },
  {
    slug: "annual-lut-filing-service",
    title: "Annual LUT Filing Service (GST)",
    category: "GST & Compliance",
    price: "₹1,499",
    turnaround: "1 – 2 Business Days",
    summary:
      "Letter of Undertaking (Form GST RFD-11) filing for exporters of goods and services to export without paying IGST.",
    deliverables: [
      "GST RFD-11 application filing",
      "ARN & approved LUT certificate",
    ],
    documents: ["GST Portal Login", "Previous Year LUT (if any)", "2 Witness Details"],
  },
  {
    slug: "annual-compliance-retainer-service",
    title: "Annual Compliance Retainer",
    category: "GST & Compliance",
    price: "₹14,999",
    priceNote: "Annual package",
    turnaround: "Ongoing Year-Round",
    summary:
      "Complete year-round ROC, GST, TDS, and income tax compliance management for growing companies and LLPs.",
    deliverables: [
      "Monthly/Quarterly GST & TDS filings",
      "Annual ROC filings (AOC-4, MGT-7 / Form 8, 11)",
      "Dedicated compliance calendar & alerts",
    ],
    documents: ["Company Incorporation Docs", "GST/TAN/MCA Credentials", "Bank Statements"],
  },
  {
    slug: "pt-notice-registration-service",
    title: "Professional Tax (PT) Registration & Notice",
    category: "GST & Compliance",
    price: "₹2,499",
    turnaround: "3 – 5 Business Days",
    summary:
      "State-level Professional Tax (PTRC/PTEC) registration and compliance notice resolution for employers and professionals.",
    deliverables: [
      "PTEC / PTRC registration certificate",
      "Challan & return setup",
    ],
    documents: ["PAN, Aadhaar & Photo", "Business Address Proof", "Incorporation / Shop Act Docs"],
  },

  // Business Setup
  {
    slug: "startup-launch-kit-service",
    title: "Startup Launch Kit Service",
    category: "Business Setup",
    price: "₹9,999",
    priceNote: "All-in-one bundle",
    turnaround: "7 – 10 Business Days",
    popular: true,
    summary:
      "Complete entity incorporation, PAN/TAN, GST registration, MSME Udyam, and initial compliance setup for new founders.",
    deliverables: [
      "Entity registration (Pvt Ltd / LLP / Prop)",
      "PAN, TAN & Bank Account kit",
      "GST & Udyam MSME registration",
      "Startup India advisory",
    ],
    documents: ["Founders PAN & Aadhaar", "Passport Photos", "Office Rent Agreement & Utility Bill"],
  },
  {
    slug: "llp-registration-service",
    title: "LLP Registration Service",
    category: "Business Setup",
    price: "₹6,999",
    priceNote: "Excl. govt stamp duty",
    turnaround: "7 – 12 Business Days",
    summary:
      "Limited Liability Partnership incorporation with 2 DSCs, DPINs, name reservation (RUN-LLP), and LLP Agreement drafting.",
    deliverables: [
      "2 Digital Signature Certificates (DSC)",
      "Name approval & FiLLiP filing",
      "Certificate of Incorporation, PAN & TAN",
      "Drafted LLP Agreement (Form 3)",
    ],
    documents: ["Partners PAN & Aadhaar", "Bank Statement / Utility Bill", "Registered Office NOC"],
  },
  {
    slug: "one-person-company-registration-service",
    title: "One Person Company (OPC) Registration",
    category: "Business Setup",
    price: "₹7,999",
    priceNote: "Excl. govt fees",
    turnaround: "7 – 12 Business Days",
    summary:
      "Incorporate a solo-founder corporate entity with limited liability via SPICe+ including MOA, AOA, PAN, and TAN.",
    deliverables: [
      "1 DSC & DIN",
      "SPICe+ Incorporation & COI",
      "MOA, AOA, PAN & TAN",
    ],
    documents: ["Director & Nominee PAN/Aadhaar", "Address Proofs", "Office NOC & Electricity Bill"],
  },
  {
    slug: "registered-partnership-firm-setup",
    title: "Registered Partnership Firm Setup",
    category: "Business Setup",
    price: "₹4,999",
    turnaround: "5 – 7 Business Days",
    summary:
      "Custom Partnership Deed drafting, notarization guidance, Registrar of Firms filing, and firm PAN/GST setup.",
    deliverables: [
      "Custom Partnership Deed",
      "Firm PAN & TAN application",
      "Registration filing support",
    ],
    documents: ["Partners ID & Address Proofs", "Profit-Sharing Terms", "Office Address Proof"],
  },
  {
    slug: "shop-and-establishment-registration-gumasta",
    title: "Shop & Establishment Registration (Gumasta)",
    category: "Business Setup",
    price: "₹2,999",
    turnaround: "3 – 7 Business Days",
    popular: true,
    summary:
      "Mandatory state Shop & Establishment / Gumasta license for retail shops, offices, and commercial establishments.",
    deliverables: [
      "State portal application filing",
      "Official Shop & Establishment Certificate",
    ],
    documents: ["Owner PAN & Aadhaar", "Shop Photo with Signboard", "Rent Agreement / Ownership Proof"],
  },
  {
    slug: "esic-registration-service",
    title: "ESIC Registration Service",
    category: "Business Setup",
    price: "₹2,999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Employees' State Insurance Corporation (ESIC) employer registration and 17-digit code allotment.",
    deliverables: [
      "ESIC Employer Code (C-11)",
      "Employee onboarding guidance",
    ],
    documents: ["Business PAN & COI/License", "Cancelled Cheque", "Employee List (10+ staff)"],
  },
  {
    slug: "epfo-registration-service",
    title: "EPFO Registration Service",
    category: "Business Setup",
    price: "₹2,999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Provident Fund (EPFO) establishment registration via Shram Suvidha portal with DSC signing support.",
    deliverables: [
      "PF Establishment Code Allotment",
      "Shram Suvidha portal setup",
    ],
    documents: ["Company PAN & Incorporation Docs", "Director DSC", "Employee Details & Bank Proof"],
  },
  {
    slug: "fssai-registration-service",
    title: "FSSAI Registration Service",
    category: "Business Setup",
    price: "₹2,499",
    priceNote: "Basic / State / Central",
    turnaround: "5 – 7 Business Days",
    summary:
      "Food safety license registration (FoSCoS) for restaurants, cloud kitchens, food traders, and manufacturers.",
    deliverables: [
      "FoSCoS application & fee filing",
      "14-digit FSSAI Certificate",
    ],
    documents: ["Applicant Photo & ID", "Business Premise Proof", "Food Category List"],
  },
  {
    slug: "iso-certification-service",
    title: "ISO Certification Service",
    category: "Business Setup",
    price: "₹4,999",
    priceNote: "ISO 9001 / 14001 / 27001",
    turnaround: "5 – 10 Business Days",
    summary:
      "End-to-end documentation and certification coordination for ISO 9001:2015 Quality Management and tender eligibility.",
    deliverables: [
      "Quality manual & audit documentation",
      "Accredited ISO Certificate",
    ],
    documents: ["Company Registration / GST", "Scope of Business", "Sample Invoices"],
  },
  {
    slug: "digital-signature-certificate-dsc-service",
    title: "Digital Signature Certificate (DSC)",
    category: "Business Setup",
    price: "₹1,499",
    priceNote: "Class 3 + USB Token",
    turnaround: "24 Hours",
    summary:
      "Class 3 Digital Signature Certificate with FIPS USB token for Income Tax, GST, MCA, and Government e-Tenders.",
    deliverables: [
      "2-Year Class 3 Signing/Combo DSC",
      "Video KYC verification support",
    ],
    documents: ["PAN & Aadhaar", "Passport Photo", "Email & Mobile for eKYC"],
  },
  {
    slug: "copyright-registration-service",
    title: "Copyright Registration Service",
    category: "Business Setup",
    price: "₹4,999",
    priceNote: "Excl. govt fees",
    turnaround: "5 – 7 Days (Filing)",
    summary:
      "Protect literary works, software code, logos, videos, and creative assets with official Copyright Office filing.",
    deliverables: [
      "Form XIV filing & Diary Number",
      "NOC & Statement of Particulars drafting",
    ],
    documents: ["Work Copy / Source Code", "Author ID Proof", "Publisher NOC (if applicable)"],
  },
  {
    slug: "trademark-objection-reply-service",
    title: "Trademark Objection Reply Service",
    category: "Business Setup",
    price: "₹3,499",
    turnaround: "3 – 5 Business Days",
    summary:
      "Legal reply drafting to Section 9 / Section 11 Examination Reports to protect your brand name application.",
    deliverables: [
      "Detailed legal examination reply",
      "Evidence of prior use compilation",
      "IP India portal filing",
    ],
    documents: ["Trademark Application No.", "Examination Report PDF", "Brand Usage Proofs"],
  },
  {
    slug: "ngo-tax-exemption-registration-bundle",
    title: "NGO 12A & 80G Tax Exemption Bundle",
    category: "Business Setup",
    price: "₹7,999",
    turnaround: "10 – 15 Business Days",
    summary:
      "Form 10A/10AB filings for Section 12A tax exemption and Section 80G donor deduction eligibility for Trusts & Section 8 NGOs.",
    deliverables: [
      "12A & 80G provisional/final applications",
      "DARPAN & CSR-1 guidance",
    ],
    documents: ["Trust Deed / MOA & COI", "NGO PAN", "Activity Report & Financials"],
  },
  {
    slug: "msme-and-mudra-loan-assistance",
    title: "MSME & Mudra Loan Project Report",
    category: "Business Setup",
    price: "₹3,999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Bank-ready CMA data, financial projections, and Udyam registration for Mudra, CGTMSE, and MSME business loans.",
    deliverables: [
      "Detailed Project Report (DPR) & CMA Data",
      "Udyam MSME Certificate",
    ],
    documents: ["KYC & Business Proof", "Last 1–2 Years ITR/Bank Statements", "Loan Requirement"],
  },
  {
    slug: "export-launch-service-kit",
    title: "Export Launch Service Kit (IEC + RCMC)",
    category: "Business Setup",
    price: "₹3,999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Everything needed to start international trade: DGFT Import Export Code (IEC), AD Code registration, and LUT setup.",
    deliverables: [
      "DGFT IEC Certificate",
      "GST LUT & AD Code guidance",
    ],
    documents: ["Business PAN & GST", "Cancelled Cheque", "Director/Proprietor KYC"],
  },

  // CFO & Accounting
  {
    slug: "virtual-cfo-service",
    title: "Virtual CFO Service",
    category: "CFO & Accounting",
    price: "₹14,999",
    priceNote: "Per month",
    turnaround: "Dedicated Ongoing",
    popular: true,
    summary:
      "Strategic financial leadership, cash-flow forecasting, MIS reporting, board decks, and tax governance for scaling startups & SMEs.",
    deliverables: [
      "Monthly MIS & cash-flow dashboard",
      "Budget vs actual variance analysis",
      "Compliance & tax risk oversight",
      "Bi-weekly founder strategy calls",
    ],
    documents: ["Accounting Software Access", "Bank & Loan Statements", "Cap Table / Contracts"],
  },
  {
    slug: "monthly-bookkeeping-service",
    title: "Monthly Bookkeeping Service",
    category: "CFO & Accounting",
    price: "₹3,999",
    priceNote: "Per month",
    turnaround: "Monthly Cycle",
    summary:
      "Clean, audit-ready accounting in Tally / Zoho Books / QuickBooks with bank reconciliation and GST-ready ledgers.",
    deliverables: [
      "Purchase, sales & expense entry",
      "Bank & credit card reconciliation",
      "Monthly P&L and Balance Sheet",
    ],
    documents: ["Bank Statements", "Sales & Purchase Invoices", "Expense Vouchers"],
  },
  {
    slug: "financial-statements-package",
    title: "Financial Statements & Balance Sheet Package",
    category: "CFO & Accounting",
    price: "₹4,999",
    turnaround: "3 – 5 Business Days",
    summary:
      "Compilation of Profit & Loss Account, Balance Sheet, Cash Flow, and Schedules for bank loans, tenders, and tax filing.",
    deliverables: [
      "Balance Sheet & P&L Account",
      "Fixed Asset & Depreciation Schedule",
      "Audit-ready trial balance",
    ],
    documents: ["Full-Year Bank Statements", "Sales/Purchase Summary", "Previous Year Financials"],
  },

  // Tools & Advisory
  {
    slug: "tax-consultation-appointment",
    title: "1-on-1 Tax Consultation Appointment",
    category: "Tools & Advisory",
    price: "₹499",
    priceNote: "10–15 min focused session",
    turnaround: "Same Day / Next Day",
    popular: true,
    summary:
      "Direct phone or video consultation with a RaoTax expert to clarify notices, tax regime choices, or business structuring.",
    deliverables: [
      "1-on-1 expert call (Rated 4.9/5 across 1,200+ sessions)",
      "Actionable next-steps summary on WhatsApp",
    ],
    documents: ["Brief query or notice copy (optional)"],
  },
  {
    slug: "old-vs-new-tax-regime-calculator",
    title: "Old vs New Tax Regime Calculator",
    category: "Tools & Advisory",
    price: "Free",
    turnaround: "Instant Online Tool",
    summary:
      "Interactive tax comparison calculator built directly into our new website—compare Old vs New regime tax liability instantly.",
    deliverables: ["Instant regime comparison", "Standard deduction & 87A rebate check"],
    documents: ["No documents required"],
  },
  {
    slug: "compliance-excel-templates-pack",
    title: "Business & Tax Excel Trackers Pack",
    category: "Tools & Advisory",
    price: "Free",
    priceNote: "Included for clients",
    turnaround: "Instant Request via WhatsApp",
    summary:
      "Ready-to-use templates for Salary Slips, TDS/TCS Tracker, PF/ESI Calculator, GST Return Tracker, Cash Book, Expense Planner, and Inventory.",
    deliverables: [
      "Salary Slip & PF/ESI Excel Templates",
      "GST Invoice & Return Filing Tracker",
      "Cash Book, Budget & Inventory Trackers",
    ],
    documents: ["Request via WhatsApp or Contact Form"],
  },
];
