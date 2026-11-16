import avatarPhoto from "../components/photo/IMG_9318-fallback.jpg";
import avatarPhotoWebp from "../components/photo/IMG_9318.webp";

export type ProjectCategory =
  "Web" | "Backend" | "Mobile" | "AI/CV" | "Security";
export type ProjectPresentation =
  "browser" | "phone-dashboard" | "desktop" | "dashboard" | "pos";

export type ProjectMediaAsset = {
  src: string;
  alt: string;
};

export type ProjectMedia = {
  kind: "desktop" | "mobile" | "dashboard" | "gallery";
  assets: ProjectMediaAsset[];
};

export type ArchitectureTier = {
  tier: string;
  technology: string;
  detail: string;
};

export type EngineeringDecision = {
  title: string;
  reason: string;
};

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  role: string;
  problem: string;
  solution: string;
  architecture: string;
  categories: ProjectCategory[];
  stack: string[];
  highlights: string[];
  security?: string;
  testing?: string;
  status: string;
  repository?: string;
  repositoryLabel?: string;
  featured?: boolean;
  presentation: ProjectPresentation;
  accent: string;
  media?: ProjectMedia;
  // Phase 5 engineering evidence extensions
  architectureTiers?: ArchitectureTier[];
  decisions?: EngineeringDecision[];
  securityDetails?: string[];
  testingDetails?: string[];
  challenges?: string[];
  lessons?: string[];
};

export const professionalIdentity = {
  primary: "Information Technology Student",
  secondary: "Full-Stack Developer",
  directions: [
    "Backend Engineering",
    "Full-Stack Development",
    "Application Security",
    "IT Support & Operations",
  ],
};

export const education = {
  degree: "Bachelor of Science in Information Technology",
  institution: "Build Bright University",
  campus: "Battambang Campus",
  period: "2023 — Present",
  status: "Final year",
  focus:
    "Software engineering, database architecture, networking fundamentals, cybersecurity, and practical IT systems.",
};

export const languages = [
  { language: "Khmer", proficiency: "Native / Excellent" },
  { language: "English", proficiency: "Developing working proficiency" },
];

export const workingPrinciples = [
  {
    title: "Responsible",
    description:
      "Accountable execution across transactional integrity, business logic, and reliable states.",
  },
  {
    title: "Research-Driven",
    description:
      "Methodical technical investigation before adopting patterns, packages, or architectural boundaries.",
  },
  {
    title: "Collaborative",
    description:
      "Clear communication, Git workflows, clean documentation, and respectful cross-team coordination.",
  },
  {
    title: "Independent Learning",
    description:
      "Continuous hands-on self-study across modern ecosystems, official docs, and system diagnostics.",
  },
];

export type HowIWorkStep = {
  step: string;
  title: string;
  summary: string;
  evidence: string;
};

export const howIWork: HowIWorkStep[] = [
  {
    step: "01",
    title: "Understand & Scope",
    summary:
      "Analyze user roles, workflow boundaries, and data models before writing implementation code.",
    evidence:
      "Role boundaries, data flows, and explicit API contract expectations.",
  },
  {
    step: "02",
    title: "Design Architecture",
    summary:
      "Structure clean service layers, relational data schemas, and role-based access rules.",
    evidence:
      "Versioned migrations (Flyway/EF), schema normalization, and least-privilege tokens.",
  },
  {
    step: "03",
    title: "Implement & Test",
    summary:
      "Build typed components, isolated business logic, and automated test assertions.",
    evidence:
      "Layered architecture, unit assertions, and practical integration checks.",
  },
  {
    step: "04",
    title: "Secure & Harden",
    summary:
      "Enforce input validation pipelines, session tokens, and local offline protections.",
    evidence:
      "Parameterized queries, token validation, rate-limiting, and local biometric processing.",
  },
  {
    step: "05",
    title: "Verify & Deliver",
    summary:
      "Validate builds in CI, run diagnostic scripts, and verify cross-device reliability.",
    evidence:
      "GitHub Actions CI checks, cross-device verification, and environment doctor scripts.",
  },
];

export type ITFoundationDomain = {
  domain: string;
  title: string;
  description: string;
  evidenceType: "Academic Lab" | "System Lab" | "Practical Practice";
  evidenceContext: string;
  evidenceNotes: string[];
  skills: string[];
};

export const itFoundations: ITFoundationDomain[] = [
  {
    domain: "NETWORK",
    title: "LAN & Networking Fundamentals",
    description:
      "Network topography, IP addressing, and connectivity diagnostics.",
    evidenceType: "Academic Lab",
    evidenceContext: "BBU IT Networking Curriculum & Hardware Labs",
    evidenceNotes: [
      "Subnetting calculations & Cisco Packet Tracer topology designs",
      "Physical router, switch, and AP patch cabling & configuration",
      "ICMP, traceroute, and ARP connectivity diagnostics",
    ],
    skills: [
      "IP Addressing & Subnetting",
      "DNS & DHCP Configuration",
      "LAN Switching & Basic Routing",
      "Router & Access Point Setup",
      "Connectivity Diagnostics (ping, traceroute)",
    ],
  },
  {
    domain: "SYSTEMS",
    title: "Operating Systems & Administration",
    description:
      "Workstation and server environments across Windows and Linux platforms.",
    evidenceType: "System Lab",
    evidenceContext: "BBU Systems Laboratory & Personal Practice Environments",
    evidenceNotes: [
      "Ubuntu & Kali Linux terminal administration and permissions",
      "Windows Server domain environment setup and service controls",
      "Daemon lifecycle management and scheduled automation",
    ],
    skills: [
      "Windows Client & Server Environments",
      "Linux Fundamentals (Ubuntu, Kali)",
      "Service & Process Management",
      "User Accounts & NTFS/POSIX Permissions",
      "Task Scheduler & System Services",
    ],
  },
  {
    domain: "SUPPORT",
    title: "Hardware, Peripherals & Workplace IT",
    description:
      "Component assembly, peripheral integration, and user support diagnostics.",
    evidenceType: "Practical Practice",
    evidenceContext: "Hands-on Technical Practice & Workstation Maintenance",
    evidenceNotes: [
      "Desktop workstation motherboard, CPU, RAM, and storage assembly",
      "OS imaging, clean installation, and driver troubleshooting",
      "Network printer, scanner, and workplace email client configuration",
    ],
    skills: [
      "Hardware Assembly & Component Diagnostics",
      "OS & Application Installation",
      "Network Printer & Scanner Configuration",
      "Workplace Email Client Setup (IMAP/SMTP/Exchange)",
      "First-Line Hardware & Software Support",
    ],
  },
];

export const profile = {
  name: "Koeurng Vireak",
  shortName: "Vireak",
  role: "Information Technology Student · Full-Stack Developer",
  tagline:
    "Final-year Information Technology student building practical software across full-stack development, backend systems, application security, and IT infrastructure.",
  email: "koeurngvireak@bb.bbu.edu.kh",
  location: "Battambang, Cambodia",
  github: "https://github.com/KoeurngVireakk",
  avatar: avatarPhoto,
  avatarWebp: avatarPhotoWebp,
  resumeUrl: undefined as string | undefined, // No verified public-safe resume is available.
};

export const facts = [
  { label: "Education", value: "B.IT (Final Year)" },
  { label: "Institution", value: "Build Bright University" },
  { label: "Primary focus", value: "Backend & Full-Stack" },
  { label: "Location", value: "Battambang, Cambodia" },
];

export const heroChapters = [
  {
    name: "Origins",
    title: "Building from Battambang.",
    description:
      "An IT student’s curiosity, rooted in Cambodia and open to the world.",
  },
  {
    name: "Craft",
    title: "Imagination, made dependable.",
    description:
      "Thoughtful interfaces. Clear boundaries. Systems built with care.",
  },
  {
    name: "Next",
    title: "The next chapter is open.",
    description:
      "Ready to learn, contribute, and build alongside a thoughtful engineering team.",
  },
];

export type FocusArea = {
  title: string;
  description: string;
  technologies: string[];
  demonstratedProjects: Array<{
    slug: string;
    name: string;
    shortName: string;
    role: string;
  }>;
};

export const focusAreas: FocusArea[] = [
  {
    title: "Frontend Engineering",
    description:
      "Responsive product interfaces with React, TypeScript, Tailwind CSS, Razor and Thymeleaf views, and practical UX flows.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML/CSS",
    ],
    demonstratedProjects: [
      {
        slug: "koupreng-einvitation",
        name: "Koupreng E-Invitation",
        shortName: "EI",
        role: "Full-Stack RSVP & Guest Client",
      },
      {
        slug: "e-menu-saas",
        name: "E-Menu SaaS",
        shortName: "EM",
        role: "PWA Customer Catalog & Admin UI",
      },
    ],
  },
  {
    title: "Backend & Data",
    description:
      "REST APIs, authentication, authorization, transactions, relational data modeling, migrations, and server-side business rules.",
    technologies: [
      "Java",
      "Spring Boot",
      "Laravel",
      "ASP.NET Core",
      "MySQL",
      "SQL Server",
    ],
    demonstratedProjects: [
      {
        slug: "koupreng-einvitation",
        name: "Koupreng E-Invitation",
        shortName: "EI",
        role: "Spring Boot REST Services & MySQL",
      },
      {
        slug: "loan-management",
        name: "Loan Management System",
        shortName: "LM",
        role: "Transactional Services & Flyway",
      },
      {
        slug: "sale-management",
        name: "Sale Management System",
        shortName: "SM",
        role: "EF Core ORM & Negative-Stock Rules",
      },
      {
        slug: "e-menu-saas",
        name: "E-Menu SaaS",
        shortName: "EM",
        role: "Laravel REST API & Schema Design",
      },
    ],
  },
  {
    title: "Mobile & Applied AI",
    description:
      "Flutter applications and local computer-vision workflows using InsightFace, OpenCV, ONNX Runtime, and camera integrations.",
    technologies: [
      "Flutter",
      "Dart",
      "Python",
      "PySide6",
      "InsightFace",
      "OpenCV",
    ],
    demonstratedProjects: [
      {
        slug: "krama",
        name: "KRAMA",
        shortName: "KR",
        role: "Flutter Client & Cloud Functions",
      },
      {
        slug: "face-attendance-studio",
        name: "Face Attendance Studio",
        shortName: "FA",
        role: "PySide6 & Local ONNX Inference",
      },
    ],
  },
  {
    title: "Security & Delivery",
    description:
      "Secure-by-design application work including role-based access control, secret handling, CI/CD, Docker, Cloudflare, and testing.",
    technologies: [
      "Spring Security",
      "ASP.NET Identity",
      "GitHub Actions",
      "Docker",
      "Cloudflare",
      "Kali Linux",
    ],
    demonstratedProjects: [
      {
        slug: "loan-management",
        name: "Loan Management System",
        shortName: "LM",
        role: "Spring Security RBAC & CSRF Protection",
      },
      {
        slug: "sale-management",
        name: "Sale Management System",
        shortName: "SM",
        role: "ASP.NET Identity & Antiforgery Tokens",
      },
      {
        slug: "krama",
        name: "KRAMA",
        shortName: "KR",
        role: "Deny-by-Default Firestore Security Rules",
      },
      {
        slug: "face-attendance-studio",
        name: "Face Attendance Studio",
        shortName: "FA",
        role: "Zero-Cloud Local Biometric Processing",
      },
    ],
  },
];

export const technologyRail = [
  "React",
  "TypeScript",
  "Spring Boot",
  "Java",
  "Laravel",
  "ASP.NET Core",
  "Flutter",
  "Dart",
  "Firebase",
  "MySQL",
  "SQL Server",
  "Python",
  "Docker",
  "Cloudflare",
  "GitHub Actions",
];

export const technologyProjectMap: Record<
  string,
  Array<{ slug: string; name: string; shortName: string }>
> = {
  React: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
    { slug: "e-menu-saas", name: "E-Menu SaaS", shortName: "EM" },
  ],
  TypeScript: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
    { slug: "krama", name: "KRAMA", shortName: "KR" },
  ],
  "Spring Boot": [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
    {
      slug: "loan-management",
      name: "Loan Management System",
      shortName: "LM",
    },
  ],
  Java: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
    {
      slug: "loan-management",
      name: "Loan Management System",
      shortName: "LM",
    },
  ],
  Dart: [
    { slug: "luna-cafe", name: "Luna Cafe", shortName: "LC" },
    { slug: "krama", name: "KRAMA", shortName: "KR" },
  ],
  Laravel: [
    { slug: "luna-cafe", name: "Luna Cafe", shortName: "LC" },
    { slug: "e-menu-saas", name: "E-Menu SaaS", shortName: "EM" },
  ],
  "ASP.NET Core": [
    {
      slug: "sale-management",
      name: "Sale Management System",
      shortName: "SM",
    },
  ],
  Flutter: [
    { slug: "luna-cafe", name: "Luna Cafe", shortName: "LC" },
    { slug: "krama", name: "KRAMA", shortName: "KR" },
  ],
  Firebase: [{ slug: "krama", name: "KRAMA", shortName: "KR" }],
  MySQL: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
    {
      slug: "loan-management",
      name: "Loan Management System",
      shortName: "LM",
    },
    { slug: "e-menu-saas", name: "E-Menu SaaS", shortName: "EM" },
  ],
  "SQL Server": [
    {
      slug: "sale-management",
      name: "Sale Management System",
      shortName: "SM",
    },
  ],
  Python: [
    {
      slug: "face-attendance-studio",
      name: "Face Attendance Studio",
      shortName: "FA",
    },
  ],
  Docker: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
  ],
  Cloudflare: [
    {
      slug: "koupreng-einvitation",
      name: "Koupreng E-Invitation",
      shortName: "EI",
    },
  ],
  "GitHub Actions": [
    {
      slug: "sale-management",
      name: "Sale Management System",
      shortName: "SM",
    },
    {
      slug: "loan-management",
      name: "Loan Management System",
      shortName: "LM",
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "luna-cafe",
    name: "Luna Cafe",
    shortName: "LC",
    tagline: "A considered café commerce experience",
    description:
      "A Flutter phone and tablet POS with a Laravel API, configurable drink modifiers, bilingual Khmer/English interfaces, and server-quoted USD/KHR cash settlement.",
    role: "Personal project · mobile and backend engineering",
    problem:
      "A café checkout must keep custom drinks, cash in two currencies, pricing policies, and ingredient stock consistent under concurrent operations.",
    solution:
      "Keep interaction in Flutter and financial authority in Laravel. Server quotes bind the order, actor, rate version, original tender and returned change before settlement.",
    architecture: "Flutter / Dart → Laravel REST API → MySQL transactions",
    categories: ["Mobile", "Backend", "Security"],
    stack: ["Flutter", "Dart", "Laravel", "MySQL", "REST API"],
    highlights: [
      "Configurable sizes, sweetness, milk and add-ons",
      "USD accounting with original USD/KHR tender evidence",
      "Khmer/English localization and recipe-based stock consumption",
    ],
    security:
      "Cashier, manager and admin boundaries; actor-scoped idempotency and object-level authorization.",
    testing:
      "Repository reports Flutter unit/widget, Laravel feature/unit, and MySQL concurrency checks; not rerun for this portfolio.",
    status: "Implemented · device acceptance remains",
    presentation: "phone-dashboard",
    accent: "#d6b36d",
    featured: true,
    repositoryLabel: "Private source · case study available",
    media: {
      kind: "mobile",
      assets: [
        {
          src: "/images/projects/luna-cafe-pos.webp",
          alt: "Actual Luna Cafe Android emulator POS catalog with café drinks and Khmer navigation",
        },
      ],
    },
    architectureTiers: [
      {
        tier: "Client",
        technology: "Flutter & Dart",
        detail:
          "Feature-first presentation, domain and data boundaries, with adaptive phone/tablet layouts and ARB localization.",
      },
      {
        tier: "Authority",
        technology: "Laravel REST API",
        detail:
          "Re-evaluates catalog prices and approved policies, issues expiring cash quotes, and authorizes staff actions.",
      },
      {
        tier: "Persistence",
        technology: "MySQL InnoDB",
        detail:
          "Atomically persists accepted payment evidence and recipe stock consumption; locks conflicting inventory writes.",
      },
    ],
    decisions: [
      {
        title: "Server-authoritative pricing",
        reason:
          "Client previews are non-binding. The API recalculates prices and approved discounts before accepting the order.",
      },
      {
        title: "Exact currency arithmetic",
        reason:
          "Integer cents and rational exchange rates retain original tender, actual returned change and rounding evidence.",
      },
      {
        title: "Explicit delivery boundaries",
        reason:
          "Checkout requires a reachable API. Receipt preview is implemented; offline checkout, physical printing, iOS and real provider settlement are not established.",
      },
    ],
    securityDetails: [
      "Role and object-level authorization isolate cashier, manager and admin operations.",
      "Actor-scoped idempotency keys protect replayed payment intent.",
      "Expired or changed FX quotes require refresh and cashier reconfirmation.",
    ],
    testingDetails: [
      "The repository completion report records Flutter analysis, unit/widget tests and Android emulator checks.",
      "Laravel tests separate SQLite checks from MySQL-specific concurrency verification.",
      "These are repository-reported results; this portfolio task did not rerun application suites or verify production readiness.",
    ],
    challenges: [
      "Keeping original-currency tender, accounting value, change and ingredient stock consistent during settlement.",
    ],
    lessons: [
      "Financial previews need a clear authority boundary and explicit reconfirmation when facts change.",
    ],
  },
  {
    slug: "koupreng-einvitation",
    name: "Koupreng E-Invitation",
    shortName: "EI",
    tagline: "A connected Khmer celebration platform",
    description:
      "A team-built invitation system connecting host publishing, public invitations, guest responses, check-in and event operations.",
    role: "Team project · full-stack contribution",
    problem:
      "Hosts need connected invitation and guest workflows while public presentation remains separate from administrative authority.",
    solution:
      "Independent React user/admin applications share a Spring Boot modular monolith, explicit API contracts and MySQL business state.",
    architecture: "React & TypeScript → Spring Boot modular monolith → MySQL",
    categories: ["Web", "Backend", "Security"],
    stack: ["React", "TypeScript", "Spring Boot", "MySQL", "JWT", "Playwright"],
    highlights: [
      "Separate user and admin applications",
      "Ownership-aware invitation and guest boundaries",
      "Versioned migrations and generated API contract review",
    ],
    security:
      "Backend-verified identity and ownership; administrative authority stays on the server.",
    testing:
      "Architecture documentation describes executable boundary rules, API contract checks and integration tests.",
    status: "Integrated · external release gates remain",
    presentation: "browser",
    accent: "#c8b6df",
    featured: true,
    repository: "https://github.com/Ny-Panha/Koupreng-invitation_project",
    media: {
      kind: "desktop",
      assets: [
        {
          src: "/images/projects/koupreng-marketing.webp",
          alt: "Actual Koupreng Khmer marketing page captured from the local application",
        },
      ],
    },
    architectureTiers: [
      {
        tier: "Experience",
        technology: "React & TypeScript",
        detail:
          "Independent user/host and admin applications with separate routes and builds.",
      },
      {
        tier: "Business authority",
        technology: "Spring Boot",
        detail:
          "Domain modules own authorization, transaction boundaries and provider adapters.",
      },
      {
        tier: "Durable state",
        technology: "MySQL & Flyway",
        detail:
          "Append-only schema migrations; public guest responses use dedicated safe DTOs.",
      },
    ],
    decisions: [
      {
        title: "One authoritative backend",
        reason:
          "Frontend views and provider integrations never own trusted payment, pricing or permission state.",
      },
      {
        title: "Reviewable API contracts",
        reason:
          "Runtime OpenAPI output is compared against a generated, checked-in contract artifact.",
      },
    ],
    securityDetails: [
      "Signed JWT validation includes issuer, expiry and active-user state.",
      "Invitation children use ownership-aware lookups; public reads apply publication/privacy checks.",
      "External release gates remain; no live financial-readiness claim is made.",
    ],
    testingDetails: [
      "Architecture documentation specifies executable controller/module boundary rules.",
      "Integration tests cover authentication and conditional CSRF paths.",
      "Repository suites were inspected as evidence, not executed during this redesign.",
    ],
    challenges: [
      "Coordinating public guest experiences with host and administrator operations.",
    ],
    lessons: [
      "Explicit contracts help a team evolve independently without moving authority into the browser.",
    ],
  },
  {
    slug: "krama",
    name: "KRAMA",
    shortName: "KR",
    tagline: "Cambodian culture, connected through commerce",
    description:
      "A university Flutter/Firebase demo connecting customers, admins, artisan/vendors and creators through a traceable fashion journey.",
    role: "Final-year portfolio · application architecture and implementation",
    problem:
      "Multiple actor experiences must agree on orders, stock, loyalty and commission state without trusting client calculations.",
    solution:
      "Callable Cloud Functions own sensitive mutations, Firestore streams connect the UI, and emulator-backed workflows keep the demo reproducible.",
    architecture: "Flutter & Riverpod → TypeScript Cloud Functions → Firestore",
    categories: ["Mobile", "Backend", "Security"],
    stack: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Functions",
      "Riverpod",
      "TypeScript",
    ],
    highlights: [
      "Feature-first presentation/application/domain/data layers",
      "Transactional stock and server-calculated integer totals",
      "Explicit demo payments; no real money or payout processing",
    ],
    security:
      "Deny-by-default data rules and backend role/ownership checks guard sensitive writes.",
    testing:
      "Repository reports Flutter, Functions, rules and emulator integration checks; not rerun here.",
    status: "University demo · simulated payments",
    presentation: "phone-dashboard",
    accent: "#b7c7a4",
    featured: true,
    repositoryLabel: "Private source · university case study",
    architectureTiers: [
      {
        tier: "Client",
        technology: "Flutter & Riverpod",
        detail:
          "Presentation → application → domain → data; domain models avoid Flutter/Firebase dependencies.",
      },
      {
        tier: "Trusted mutations",
        technology: "TypeScript Cloud Functions",
        detail:
          "Re-read product prices, roles and stock before changing orders, inventory, loyalty or demo payment state.",
      },
      {
        tier: "Data",
        technology: "Cloud Firestore",
        detail:
          "Transactions and deny-by-default rules separate customer, admin, artisan/vendor and creator data.",
      },
    ],
    decisions: [
      {
        title: "Make simulation unmistakable",
        reason:
          "KHQR is a non-bank demo and cannot receive money. The system is a local university demonstration.",
      },
      {
        title: "Keep sensitive writes server-side",
        reason:
          "Client totals, loyalty awards and inventory mutations cannot act as business authority.",
      },
    ],
    securityDetails: [
      "Four actor experiences: customer, admin, artisan/vendor and creator.",
      "Direct client order, inventory, loyalty and payment mutations are blocked.",
      "Cloud deployment, professional review and real payment/payout integration remain separate work.",
    ],
    testingDetails: [
      "README reports Flutter and Functions suites, Firestore/Storage rules and callable emulator integration tests.",
      "Local demo verification is distinct from cloud production acceptance.",
    ],
    challenges: [
      "Connecting multiple actor journeys while retaining consistent stock and audit history.",
    ],
    lessons: [
      "A convincing portfolio demo must communicate financial simulation at every relevant boundary.",
    ],
  },
  {
    slug: "face-attendance-studio",
    name: "Face Attendance Studio",
    shortName: "FA",
    tagline: "Computer vision with a local-first boundary",
    description:
      "A Windows desktop application for member enrollment, explicit check-in/check-out, schedules, attendance corrections and reports.",
    role: "Personal project · desktop and computer-vision engineering",
    problem:
      "Attendance workflows need usable camera setup and local biometric processing with informed consent.",
    solution:
      "PySide6 coordinates a pretrained InsightFace model, OpenCV capture, ONNX Runtime inference and local SQLite attendance records.",
    architecture: "PySide6 → InsightFace / OpenCV / ONNX Runtime → SQLite",
    categories: ["AI/CV", "Security"],
    stack: [
      "Python",
      "PySide6",
      "InsightFace",
      "OpenCV",
      "ONNX Runtime",
      "SQLite",
    ],
    highlights: [
      "Explicit check-in and check-out with schedule policies",
      "CPU-first runtime and optional verified GPU fallback",
      "Isolated fictional demo data and camera-free preflight",
    ],
    security:
      "Biometric data stays local by default; consent and access controls remain operational requirements.",
    testing:
      "Setup/doctor scripts, project verification and pytest commands are documented.",
    status: "Academic / local desktop application",
    presentation: "desktop",
    accent: "#74dfe4",
    featured: true,
    repository: "https://github.com/KoeurngVireakk/face_attendance_recognition",
    architectureTiers: [
      {
        tier: "Desktop",
        technology: "PySide6",
        detail:
          "Enrollment, kiosk, administration and reporting within one application; background workers keep startup responsive.",
      },
      {
        tier: "Inference",
        technology: "InsightFace & ONNX Runtime",
        detail:
          "Uses pretrained buffalo_l weights; does not train a neural network.",
      },
      {
        tier: "Local records",
        technology: "SQLite & local templates",
        detail:
          "Attendance, settings and biometric templates stay on local storage by default.",
      },
    ],
    decisions: [
      {
        title: "Use a pretrained model honestly",
        reason:
          "The engineering work integrates recognition into attendance workflows rather than claiming novel model training.",
      },
      {
        title: "Launch without a camera",
        reason:
          "Camera-free preflight and fictional demo mode make setup and troubleshooting accessible.",
      },
    ],
    securityDetails: [
      "Unknown face images are not automatically saved.",
      "Biometric images and embeddings need informed consent and appropriate access controls.",
      "Classroom liveness checks are not security-grade anti-spoofing.",
    ],
    testingDetails: [
      "Documented doctor and project verification commands diagnose installation/runtime prerequisites.",
      "Pytest is documented; this redesign did not execute the desktop project's tests.",
    ],
    challenges: [
      "Supporting varied Windows camera and CPU/GPU environments without freezing the UI.",
    ],
    lessons: [
      "A reliable setup and recovery path is part of the product experience.",
    ],
  },
  {
    slug: "e-menu-saas",
    name: "E-Menu SaaS",
    shortName: "EM",
    tagline: "Digital menus for imperfect connections",
    description:
      "A QR-based menu platform for restaurants and cafés with a React customer/admin frontend, Laravel API, MySQL and PWA support.",
    role: "Personal project · full-stack engineering",
    problem:
      "Menus should remain readable on weak networks without caching private administration or accepting offline transactions.",
    solution:
      "Network-first public menu caching and a persistent local cart improve browsing; order/payment submission requires connectivity.",
    architecture: "React & PWA service worker → Laravel API → MySQL",
    categories: ["Web", "Backend"],
    stack: ["React", "Laravel", "Tailwind CSS", "MySQL", "PWA", "Vite"],
    highlights: [
      "QR-based public menu entry",
      "Network-first menu cache with an offline warning",
      "Authenticated admin and payment data excluded from cache",
    ],
    security:
      "Public/customer shell fallback only; admin APIs and payment-related data remain network-only.",
    testing:
      "README defines online/offline browsing and blocked submission checks; not automated-test claims.",
    status: "Implemented · launch assets pending",
    presentation: "browser",
    accent: "#e1ae7e",
    featured: false,
    repository: "https://github.com/KoeurngVireakk/e-menu-saas",
    architectureTiers: [
      {
        tier: "Client",
        technology: "React & Vite PWA",
        detail:
          "Static build precache, public menu network-first cache and localStorage cart.",
      },
      {
        tier: "API",
        technology: "Laravel",
        detail:
          "Customer/admin API with authenticated responses excluded from offline caches.",
      },
      {
        tier: "Database",
        technology: "MySQL",
        detail: "Persistent menu data behind the API.",
      },
    ],
    decisions: [
      {
        title: "Offline reading, online transactions",
        reason:
          "Browsing can use cached data; orders and payments must be submitted against live state.",
      },
    ],
    securityDetails: [
      "Authenticated admin, payment and payment-proof data are not cached.",
      "Uncached menu requests show an offline empty/error state.",
    ],
    testingDetails: [
      "Documented manual scenarios: previously cached menu, uncached offline menu, persistent cart and blocked offline submissions.",
      "Branded PWA install icons remain a pre-launch task.",
    ],
  },
  {
    slug: "loan-management",
    name: "Loan Management System",
    shortName: "LM",
    tagline: "Clear boundaries for loan operations",
    description:
      "A server-rendered Spring Boot application for borrowers, applications, branch approvals, repayment schedules, payments, reports and audits.",
    role: "Academic system · backend-focused engineering",
    problem:
      "Financial workflows need controlled approvals, consistent calculations and separation of branch responsibilities.",
    solution:
      "Spring Security roles, transactional services and Flyway migrations coordinate the loan lifecycle in one application.",
    architecture: "Thymeleaf → Spring MVC & Security → JPA / MySQL / Flyway",
    categories: ["Backend", "Web", "Security"],
    stack: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "Spring Security",
      "MySQL",
      "Flyway",
    ],
    highlights: [
      "Admin, branch manager and loan officer roles",
      "Amortization, full-installment payment and automatic closure",
      "Filtered CSV/PDF reports and audit history",
    ],
    security:
      "Role-based authorization, secure cookie configuration and inactivity timeout.",
    testing:
      "JUnit, Mockito and Spring Boot Test; README describes MySQL-backed CI verification.",
    status: "Academic implementation · private source",
    presentation: "dashboard",
    accent: "#a5badb",
    featured: false,
    repositoryLabel: "Private source · academic case study",
    architectureTiers: [
      {
        tier: "Presentation",
        technology: "Spring MVC & Thymeleaf",
        detail: "Server-rendered operational views and reporting.",
      },
      {
        tier: "Services",
        technology: "Spring Security & JPA",
        detail:
          "Role checks, calculations and transactional business services.",
      },
      {
        tier: "Database",
        technology: "MySQL & Flyway",
        detail: "Versioned migrations and schema validation.",
      },
    ],
    decisions: [
      {
        title: "Version the database with the code",
        reason:
          "Flyway migrations make schema changes reviewable and repeatable.",
      },
    ],
    securityDetails: [
      "Three supported roles separate administration, branch review and loan operations.",
      "Production requires owner-managed credentials, HTTPS cookies and disabled development seeding.",
    ],
    testingDetails: [
      "README documents Maven test/verify and isolated MySQL CI service.",
      "No test suite or remote CI result was rerun during this portfolio task.",
    ],
  },
  {
    slug: "sale-management",
    name: "Sale Management System",
    shortName: "SM",
    tagline: "The full retail workflow, connected",
    description:
      "An ASP.NET Core MVC retail system combining POS, inventory, receiving, customer records, receipts, returns, reporting and administration.",
    role: "Academic system · full-stack engineering",
    problem:
      "Retail operations need clear cashier access, stock protection and auditable changes from checkout to returns.",
    solution:
      "Razor views connect business services, EF Core and SQL Server under centrally configured Identity authorization.",
    architecture: "Razor / ASP.NET Core MVC → EF Core → SQL Server",
    categories: ["Web", "Backend", "Security"],
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "Tailwind CSS", "xUnit"],
    highlights: [
      "Admin and cashier access boundaries",
      "Receiving, adjustments and negative-stock protection",
      "Receipts, returns, reports and audit logs",
    ],
    security:
      "Identity policies, antiforgery validation, login rate limiting and security headers.",
    testing:
      "xUnit tests and CI/CD commands are documented; application tests were not rerun here.",
    status: "Academic implementation · private source",
    presentation: "pos",
    accent: "#8fc3bb",
    featured: false,
    repositoryLabel: "Private source · academic case study",
    architectureTiers: [
      {
        tier: "Presentation",
        technology: "ASP.NET Core MVC & Razor",
        detail: "Operational dashboard and POS views.",
      },
      {
        tier: "Business",
        technology: "Services & Entity Framework Core",
        detail: "Business rules, stock operations and relational persistence.",
      },
      {
        tier: "Identity / data",
        technology: "ASP.NET Identity & SQL Server",
        detail: "Admin/cashier policies, migrations and audit records.",
      },
    ],
    decisions: [
      {
        title: "Centralize request protection",
        reason:
          "Authentication, authorization and antiforgery checks protect operational workflows consistently.",
      },
    ],
    securityDetails: [
      "Admin/cashier authorization is enforced by controller policies.",
      "Login rate limiting, antiforgery validation and response headers are centrally configured.",
    ],
    testingDetails: [
      "Repository documents xUnit regression tests and GitHub Actions CI/CD.",
      "No live deployment or measured latency claim is made.",
    ],
  },
];

export const skillConstellation = [
  {
    name: "React",
    detail:
      "Responsive interfaces and connected client workflows, with clear presentation and API boundaries.",
    projects: ["koupreng-einvitation", "e-menu-saas"],
  },
  {
    name: "TypeScript",
    detail:
      "Typed frontend contracts and server-side Firebase Functions across web and mobile systems.",
    projects: ["koupreng-einvitation", "krama"],
  },
  {
    name: "Java",
    detail:
      "Service layers, role boundaries, persistence and server-rendered operational workflows.",
    projects: ["loan-management", "koupreng-einvitation"],
  },
  {
    name: "Spring Boot",
    detail:
      "Backend authority, transaction boundaries and versioned API contracts.",
    projects: ["loan-management", "koupreng-einvitation"],
  },
  {
    name: "Laravel",
    detail:
      "REST APIs that own trusted prices, authorization and relational business state.",
    projects: ["luna-cafe", "e-menu-saas"],
  },
  {
    name: "Flutter",
    detail:
      "Feature-first mobile experiences for phone and tablet, with adaptive layouts and localization.",
    projects: ["luna-cafe", "krama"],
  },
  {
    name: "Dart",
    detail:
      "Domain models, state controllers and data adapters for connected mobile products.",
    projects: ["luna-cafe", "krama"],
  },
  {
    name: "Python",
    detail:
      "Desktop application engineering and integration of pretrained local computer-vision inference.",
    projects: ["face-attendance-studio"],
  },
  {
    name: "ASP.NET Core",
    detail: "MVC retail workflows and centrally enforced Identity policies.",
    projects: ["sale-management"],
  },
  {
    name: "MySQL",
    detail:
      "Relational models, versioned migrations and transactional updates behind authoritative APIs.",
    projects: ["luna-cafe", "loan-management", "e-menu-saas"],
  },
  {
    name: "SQL Server",
    detail:
      "Relational retail persistence through Entity Framework Core and tracked migrations.",
    projects: ["sale-management"],
  },
  {
    name: "Security",
    detail:
      "Defensive authorization, role separation, offline-data boundaries and local biometric privacy.",
    projects: ["luna-cafe", "krama", "face-attendance-studio"],
  },
  {
    name: "Networking",
    detail:
      "Academic labs and practical training in LANs, IP addressing, services and connectivity diagnostics.",
    projects: [],
  },
  {
    name: "Firebase",
    detail:
      "Callable Functions, Firestore rules and emulator-driven multi-role demo workflows.",
    projects: ["krama"],
  },
  {
    name: "Git / CI",
    detail:
      "Reviewable source changes, repeatable builds and documented automated verification pipelines.",
    projects: ["loan-management", "sale-management", "krama"],
  },
];

export const journey = [
  {
    date: "2023 — Present",
    title: "Bachelor of Science in Information Technology",
    organization: "Build Bright University · Battambang Campus",
    description:
      "Academic foundation covering software engineering, relational database architecture, LAN networking, cybersecurity, and practical IT systems.",
  },
  {
    date: "2025 — 2026",
    title: "Applied Project Engineering",
    organization: "Academic & Personal Systems",
    description:
      "Built multi-tier applications across React, Spring Boot, Laravel, ASP.NET Core, Flutter, Python, relational databases, and local computer-vision workflows.",
  },
  {
    date: "2026",
    title: "Production-Minded Engineering",
    organization: "Hardening, Migrations & CI/CD",
    description:
      "Expanded beyond CRUD into role-based authorization, database migrations with Flyway, test automation, CI/CD pipelines, PWA caching, and containerized deployment.",
  },
  {
    date: "Current",
    title: "Internship & Junior Direction",
    organization: "Backend, Full-Stack, AppSec & IT Support",
    description:
      "Actively seeking internship and junior engineering opportunities to contribute reliable code, disciplined architecture habits, and foundational IT troubleshooting.",
  },
];
