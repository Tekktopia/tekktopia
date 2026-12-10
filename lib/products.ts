/** Tekktopia's own live products. Descriptions come from each product's own website. */
export type Product = {
  name: string;
  url: string;
  domain: string;
  category: string;
  summary: string;
  points: string[];
  trial?: string;
  /** False until the product's own site is up: its button asks for a demo instead of linking out. */
  live?: boolean;
  /** Anchor on /products, used by the footer. */
  slug: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Schoolivio",
    slug: "schoolivio",
    url: "https://www.schoolivio.com",
    domain: "schoolivio.com",
    category: "School management software",
    summary:
      "Run the whole school year in one workspace: admissions, fees, exams, results, timetable, attendance, school email, payroll and accounts, with an AI assistant that handles the busywork.",
    points: [
      "Admissions from application to enrolment",
      "Fees, payroll (PAYE under the Nigeria Tax Act 2025) and accounts that post themselves",
      "Online exams, results approval and report cards",
      "School email on your own domain, chat, news and a help desk",
    ],
    trial: "21-day free trial",
  },
  {
    name: "TopiaDesk",
    slug: "topiadesk",
    url: "https://www.topiadesk.com",
    domain: "topiadesk.com",
    category: "Customer support & CRM",
    summary:
      "Customer support and customer relationship management (CRM) for African teams: helpdesk, WhatsApp, customer records, SLA monitoring and IT assets in one simple workspace.",
    points: [
      "One inbox for email, WhatsApp, portal and voice requests",
      "Customer records and history for every contact (CRM)",
      "Automatic routing and workflows",
      "Real-time SLA monitoring",
      "IT assets linked to support tickets",
    ],
    trial: "14-day free trial",
  },
  {
    name: "CribXpert",
    slug: "cribxpert",
    url: "https://www.cribxpert.com",
    domain: "cribxpert.com",
    category: "Short-let booking platform",
    summary:
      "Find and book verified short-let apartments, houses and vacation rentals across Nigeria, with instant booking confirmation and secure payments.",
    points: [
      "Verified short-let listings across Nigeria",
      "Instant booking confirmation",
      "Secure online payments",
      "Host tools and an operations admin portal",
    ],
  },
  {
    name: "Apex POB",
    slug: "apex-pob",
    url: "https://apex.tekktopia.com",
    domain: "apex.tekktopia.com",
    category: "Personnel on board (POB) & site safety",
    summary:
      "Know who is on site, where they are and whether they are cleared to be there. Apex POB keeps a live record of everyone on board, so when something goes wrong the emergency response starts with an accurate headcount.",
    points: [
      "Time and attendance, with badge or RFID check-in and check-out",
      "Mustering with a live headcount during an emergency",
      "Location tracking across the zones of a site",
      "Access control, so only cleared people get in",
      "Certificate and competency checks before anyone mobilises",
    ],
    live: false,
  },
];

export default PRODUCTS;
