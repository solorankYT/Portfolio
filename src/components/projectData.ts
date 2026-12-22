export type ProjectImage = {
  file: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

/** A character from the project, shown on its card and beside its live link. */
export type ProjectMascot = {
  /** Small, still pose for the live link. */
  icon: string;
  /** Larger pose for the card cover. */
  cover: string;
};

export type ProjectCategory = "client" | "personal";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  images: [ProjectImage, ...ProjectImage[]];
  source?: string;
  live?: string;
  badges?: string[];
  mascot?: ProjectMascot;
};

export const projects: Project[] = [
  {
    id: "labada",
    title: "Labada — Laundry Shop Management",
    category: "client",
    badges: ["Live", "Multi-branch"],
    summary:
      "A management system for laundry shops with more than one branch. Counter staff price orders by weight and add-ons, print claim stubs with a QR code, and move each load from washing to pickup on a board that texts customers when it is ready. Owners see sales, cash checks per shift, and an audit log across branches.",
    tags: ["React", "Supabase", "PostgreSQL"],
    images: [
      {
        file: "labada-orders.webp",
        alt: "Labada order board with sample orders grouped into Received, Washing, Drying, Folding, and Ready for pickup",
        width: 1280,
        height: 800,
        caption: "Today's orders, grouped by stage.",
      },
      {
        file: "labada-new-order.webp",
        alt: "Labada new order form with service, weight, add-ons, and an order summary for a sample customer",
        width: 1280,
        height: 800,
        caption: "Taking a new order at the counter.",
      },
      {
        file: "labada-dashboard.webp",
        alt: "Labada admin dashboard with sample sales, cash checks per shift, recent activity, and branch totals",
        width: 1440,
        height: 1180,
        caption: "Owner dashboard across two sample branches.",
      },
    ],
    live: "https://labada-one.vercel.app/",
  },
  {
    id: "diamonds-and-studs",
    title: "Diamonds and Studs — Fine Jewelry Store",
    category: "client",
    badges: ["Shopify", "Custom design"],
    summary:
      "A Shopify store for a fine jewelry brand. I set up the store, uploaded the product catalog, and built custom pages on top of the theme: a ring builder that updates a preview as shoppers pick the diamond shape, carat, setting, metal, and size, and a request form where customers upload a reference image for a custom piece.",
    tags: ["Shopify", "Liquid", "JavaScript", "CSS"],
    images: [
      {
        file: "diamonds-home.webp",
        alt: "Diamonds and Studs homepage hero reading Fine Jewelry for Every Chapter",
        width: 1600,
        height: 784,
        caption: "Homepage hero.",
      },
      {
        file: "diamonds-design-picker.webp",
        alt: "Choose what to design section with Engagement Ring, Eternity Band, and Stud Earrings cards",
        width: 1600,
        height: 789,
        caption: "Picking what to design.",
      },
      {
        file: "diamonds-ring-builder.webp",
        alt: "Ring builder with diamond shape, carat, setting, metal, karat, and size options beside a preview of a round halo ring",
        width: 1376,
        height: 943,
        caption: "Ring builder with a live preview and price.",
      },
      {
        file: "diamonds-custom-request.webp",
        alt: "Custom design request form with name, email, reference image upload, and idea description",
        width: 1600,
        height: 790,
        caption: "Request form for a custom piece.",
      },
    ],
  },
  {
    id: "hotel-reservation",
    title: "Hotel Reservation and Billing System",
    category: "client",
    summary:
      "A Laravel capstone project that connects online reservations with front-desk operations. Guests can check room availability and manage bookings. Staff can look up reservations, record payments, and run occupancy and revenue reports.",
    tags: ["Laravel 12", "HTML", "JavaScript", "API", "CSS"],
    images: [
      {
        file: "hotel-home.webp",
        alt: "Guest-facing hotel website landing screen",
        width: 1280,
        height: 628,
        caption: "Guest-facing homepage.",
      },
      {
        file: "hotel.webp",
        alt: "Hotel booking calendar with check-in, check-out, guest count, and availability controls",
        width: 960,
        height: 640,
        caption: "Guest-facing availability calendar.",
      },
    ],
    source: "https://github.com/solorankYT/HRBS",
  },
  {
    id: "fresh-connection",
    title: "Fresh Connection – E-Commerce & Inventory Management System",
    category: "client",
    summary:
      "A customer storefront and inventory system for a fresh produce business. The application combines product and order management, sales reports, promotions, and a role-based administrative dashboard.",
    tags: ["Laravel 12", "React", "MySQL", "Inertia.js", "Tailwind CSS", "JavaScript", "REST API"],
    images: [
      {
        file: "fresh-connection.webp",
        alt: "Fresh Connection storefront for fruit and vegetable products",
        width: 1076,
        height: 619,
      },
      {
        file: "fresh-product-form.webp",
        alt: "Fresh Connection product entry form",
        width: 398,
        height: 592,
      },
    ],
  },
  {
    id: "barangay-ims",
    title: "Barangay Information Management System",
    category: "client",
    summary:
      "A local government records system with resident profiles, document issuance, and service request tracking. Staff can view and manage these records from an administrative dashboard.",
    tags: ["Laravel 12", "React", "Inertia.js", "CSS"],
    images: [
      {
        file: "barangay.webp",
        alt: "Barangay Information Management System home page",
        width: 1280,
        height: 646,
      },
      {
        file: "barangay-map.webp",
        alt: "Evacuation map in the Barangay Information Management System",
        width: 1180,
        height: 564,
      },
    ],
  },
  {
    id: "focusly",
    title: "Focusly",
    category: "personal",
    summary:
      "A productivity app with Kanban boards, Pomodoro focus sessions, and progress tracking.",
    tags: ["Laravel 12", "React", "Inertia.js", "MySQL", "shadcn/ui"],
    images: [
      {
        file: "focusly.webp",
        alt: "Focusly task management interface",
        width: 1280,
        height: 587,
      },
    ],
    source: "https://github.com/solorankYT/taskmanagement",
  },
  {
    id: "unitrack",
    title: "Unitrack",
    category: "personal",
    summary:
      "A school uniform and book storefront with multi-step checkout and an inventory dashboard for tracking stock.",
    tags: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    images: [
      {
        file: "unitrack.webp",
        alt: "Unitrack online storefront",
        width: 601,
        height: 330,
      },
    ],
    source: "https://github.com/solorankYT/unitrackk",
  },
  {
    id: "ulam-generator",
    title: "Ulam Generator",
    category: "personal",
    summary: "A meal suggestion app that recommends dishes based on the user’s preferences.",
    tags: ["Next.js", "Firebase", "shadcn/ui"],
    images: [
      {
        file: "ulam-generator.webp",
        alt: "Ulam Generator meal suggestion interface",
        width: 947,
        height: 529,
      },
    ],
    source: "https://github.com/solorankYT/ulamgenerator",
  },
  {
    id: "salapi",
    title: "Salapi",
    category: "personal",
    summary:
      "An offline budgeting app that stores data on the device. It tracks income, expenses, and transfers across bank accounts, e-wallets, and cash, with a calendar for upcoming bills.",
    tags: ["React", "TypeScript", "SQLite WASM", "PWA"],
    images: [
      {
        file: "salapi-overview.webp",
        alt: "Salapi mobile overview with a demo balance, monthly spending, and an upcoming bill",
        width: 720,
        height: 1566,
        caption: "Mobile overview with sample balances and a bill reminder.",
      },
      {
        file: "salapi-accounts.webp",
        alt: "Salapi mobile accounts screen with six demo account cards for banks, e-wallets, and cash",
        width: 720,
        height: 1566,
        caption: "Account cards and balances from a demo wallet.",
      },
      {
        file: "salapi-calendar.webp",
        alt: "Salapi mobile calendar with sample bill dates and daily spending",
        width: 720,
        height: 1566,
        caption: "Monthly calendar with sample bills and spending.",
      },
      {
        file: "salapi-transfer.webp",
        alt: "Salapi mobile transfer form with demo GCash and Cash accounts",
        width: 720,
        height: 1566,
        caption: "Draft transfer between two demo accounts.",
      },
    ],
    live: "https://www.salapi.site/",
    badges: ["Live"],
    mascot: { icon: "salapi-barya.webp", cover: "salapi-barya-wave.webp" },
  },
  {
    id: "laundry-pos",
    title: "Laundry POS",
    category: "personal",
    summary:
      "A point-of-sale app for laundry shops. Staff can create orders, print claim slips, record payments, and track pickups. Managers can review the day's order activity and collections.",
    tags: ["React", "Supabase", "PostgreSQL"],
    images: [
      {
        file: "laundry-orders.webp",
        alt: "Laundry POS order queue with sample orders, statuses, and payment actions",
        width: 1240,
        height: 720,
        caption: "Order queue with sample orders.",
      },
      {
        file: "laundry-dashboard.webp",
        alt: "Laundry POS manager dashboard showing cash and GCash collections and orders ready for pickup",
        width: 1240,
        height: 810,
        caption: "Manager dashboard with sample daily collections and pickups.",
      },
      {
        file: "laundry-payment.webp",
        alt: "Laundry POS payment drawer for a sample order with Cash selected",
        width: 420,
        height: 571,
        caption: "Recording a cash payment for a sample order.",
      },
    ],
    source: "https://github.com/solorankYT/laundry-pos",
  },
];
