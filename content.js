/* ==================================================================
   ALL WEBSITE CONTENT LIVES IN THIS FILE.
   Edit, add or remove items below, save, and refresh the browser.
   Every page (Home, Resume, Projects, Skills, Contact) reads from here.

   Tips
   - Text goes inside "double quotes". Keep the commas between items.
   - To REMOVE something, delete its whole { ... } block (and its comma).
   - To ADD something, copy an existing { ... } block and change the text.
   - Leave a list empty ( [] ) to hide that section automatically.
   ================================================================== */

window.SITE = {
  /* ---------------- About you ---------------- */
  profile: {
    name: "Indra Madesh Miryala",
    role: "Developer",                         // small text next to your name in the header
    headline: "AI-Focused Software Developer",
    location: "Andhra Pradesh, India",
    email: "miryalaindramadesh@gmail.com",
    phone: "+91 7989233927",                                 // optional, e.g. "+91 98765 43210" (leave "" to hide)
    photo: "assets/photo.jpg",                 // put your photo at this path
    resumePdf: "assets/resume.pdf",            // put your resume PDF at this path

    // Home page "A Bit About Me" text (one string per paragraph)
    about: [
      "I'm Indra Madesh Miryala, a Computer Science and Engineering student specialising in AI and Data Science at Siddhartha Institute of Science and Technology, Puttur (graduating 2027). I build practical AI applications, full-stack web systems and backend services."
    ],

    // Shown at the top of the Skills page
    lookingFor: "Open to Software Engineering, AI/ML Engineering, Python, Full-Stack and Backend Development internships."
  },

  /* ---------------- Social links (footer icons + Links section) ----------------
     icon can be: "linkedin", "github", "email", "link"                          */
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/indra-madesh-miryala-190257259/", icon: "linkedin" },
    { label: "GitHub",   url: "https://github.com/indramadesh",                            icon: "github" }
  ],

  /* ---------------- Projects (Projects page + Resume page) ----------------
     github / demo: paste a URL to show a button, or leave "" to hide it.
     image: the main picture. screenshots: extra pictures shown as thumbnails.   */
  projects: [
    {
      title: "CyberShield 360",
      year: "2026",
      status: "",                              // e.g. "In progress" (leave "" for none)
      description: [
        "A defensive cybersecurity-awareness and threat-analysis platform. It checks suspicious URLs, messages, emails, images, QR codes and websites, and explains what happened, why it matters and what to do next, with risk and confidence reported separately and always backed by evidence.",
        "It now reaches beyond the web app: a Chrome extension that checks pages as you browse and warns about risky sites, an Android companion app that can scan shared links and notifications, and optional Gmail and Outlook inbox scanning through OAuth. Detection is rule- and heuristic-based. The backend uses JWT authentication with role-based access, SSRF-guarded fetching, PII redaction and an automated pytest suite, and is deployed on Render with a PostgreSQL database."
      ],
      resumeSummary: "Built a threat-analysis platform that checks URLs, messages, emails, images, QR codes and websites, plus a Chrome extension, an Android companion app and Gmail/Outlook inbox scanning. Rule-based detection with evidence-backed risk scores; FastAPI backend with JWT auth, SSRF protection and a pytest suite, deployed on Render.",
      tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Chrome Extension", "Kotlin (Android)", "OAuth"],
      image: "assets/projects/cybershield-360/dashboard.jpg",
      imageAlt: "CyberShield 360 dashboard with quick scan, recent scans and weekly stats",
      // Extra screenshots shown as thumbnails (click to enlarge). Add or remove freely.
      screenshots: [
        { src: "assets/projects/cybershield-360/landing.jpg",            caption: "Landing page" },
        { src: "assets/projects/cybershield-360/scan-result.jpg",        caption: "Scan result: a link flagged as an impersonation attempt, with evidence" },
        { src: "assets/projects/cybershield-360/browser-protection.jpg", caption: "Browser Protection: the Chrome extension" },
        { src: "assets/projects/cybershield-360/extension-warning.jpg",  caption: "Extension warning page for a high-risk site" }
      ],
      github: "https://github.com/indramadesh/CyberShield360",
      demo: "https://cybershield360-ae6b.onrender.com",   // free hosting: the first visit can take about a minute to wake up
      links: []                                // any extra links, e.g. [{ label: "Docs", url: "https://..." }]
    },
    {
      title: "Restaurant OS",
      year: "2026",
      status: "Private source",
      description: [
        "A local-first operating system for restaurants. One PC at the counter becomes the server, and every role gets its own screen on any phone, tablet or computer on the restaurant Wi-Fi. Guests order from their table by scanning a QR code; orders go straight to the kitchen display, and the counter handles billing, takeaway and delivery. It keeps working when the internet is down.",
        "It covers GST invoices, menu and recipe-based inventory, staff duty, payroll, accounts, reports and customer feedback, with UPI payment detection from bank SMS and optional Razorpay. It is written in plain Node.js with no npm dependencies, using the built-in SQLite module and Server-Sent Events for live updates, and is secured with hashed passwords, server-side role checks, an audit log, automatic backups and signed installers and licences. It ships as a branded Windows installer for each restaurant."
      ],
      resumeSummary: "Built a local-first restaurant system: QR table ordering, kitchen display, billing with GST invoices, takeaway, inventory, staff and payroll, running from one PC over Wi-Fi with no internet needed. Plain Node.js with built-in SQLite and live updates; packaged as a signed Windows installer.",
      tags: ["Node.js", "JavaScript", "SQLite", "Server-Sent Events", "PWA", "HTML", "CSS", "PowerShell"],
      image: "assets/projects/restaurant-os/dashboard.jpg",
      // Demo video: shows a "Watch demo" button and a play tile in the screenshots (remove to hide)
      video: { src: "assets/projects/restaurant-os/demo.webm", poster: "assets/projects/restaurant-os/demo-poster.jpg",
               label: "Watch demo (3:42)", caption: "Full walkthrough: owner, kitchen, counter and a guest ordering from their phone" },
      imageAlt: "Restaurant OS owner dashboard with orders, top-selling items and order types",
      screenshots: [
        { src: "assets/projects/restaurant-os/tables-orders.jpg",     caption: "Tables & Orders: live floor view" },
        { src: "assets/projects/restaurant-os/kitchen-display.jpg",   caption: "Kitchen Display" },
        { src: "assets/projects/restaurant-os/guest-qr-ordering.jpg", caption: "Guest ordering on a phone after scanning the table QR" },
        { src: "assets/projects/restaurant-os/billing.jpg",           caption: "Billing" },
        { src: "assets/projects/restaurant-os/takeaway.jpg",          caption: "Takeaway & Delivery" },
        { src: "assets/projects/restaurant-os/menu.jpg",              caption: "Menu Management" }
      ],
      github: "",                              // source code is private
      demo: "",
      links: []
    },
    {
      title: "SmartQR Restaurant OS",
      year: "2026",
      status: "In development",
      description: [
        "A multi-tenant, cloud-style restaurant platform: many restaurants and branches on one system, each kept separate by PostgreSQL row-level security. Guests order from a table QR code with server-side pricing and live order status; staff work from a kitchen display, a waiter floor and an order board; the counter issues bills and GST invoices and takes payments, including refunds and reconciliation.",
        "Behind that sit a double-entry ledger, inventory with recipes and purchasing, analytics with CSV/Excel reports, loyalty, marketing campaigns and staff rosters with payroll. It is a NestJS modular monolith with Prisma and two React apps, built phase by phase with integration tests and Playwright browser tests. It has not been deployed yet, and payments run against a local simulator."
      ],
      resumeSummary: "Building a multi-tenant restaurant platform: QR ordering, kitchen display, billing and GST invoices, payments with reconciliation, a double-entry ledger, inventory and analytics. NestJS, Prisma and PostgreSQL row-level security with two React apps; covered by integration and Playwright browser tests.",
      tags: ["TypeScript", "NestJS", "PostgreSQL", "Prisma", "React", "Vite", "Tailwind CSS", "TanStack Query", "Zod", "Playwright", "Docker"],
      image: "assets/projects/smartqr/dashboard.jpg",
      imageAlt: "SmartQR owner dashboard: sales, bills, payments, order workflow and team for the day",
      screenshots: [
        { src: "assets/projects/smartqr/orders.jpg",          caption: "Orders across branches" },
        { src: "assets/projects/smartqr/service-floor.jpg",   caption: "Service floor: table status and requests" },
        { src: "assets/projects/smartqr/kitchen-display.jpg", caption: "Kitchen display" },
        { src: "assets/projects/smartqr/payments.jpg",        caption: "Payments" },
        { src: "assets/projects/smartqr/accounting.jpg",      caption: "Accounting: ledger overview" },
        { src: "assets/projects/smartqr/analytics.jpg",       caption: "Analytics" }
      ],
      github: "",                              // source code is private
      demo: "",
      links: []
    },
    {
      title: "Smart Timetable Generator",
      year: "2026",
      status: "",
      description: [
        "A web admin panel for colleges that generates clash-free weekly timetables for every class. Admins enter classes, faculty, subjects and assignments; the scheduler places multi-period labs first, then theory subjects, preventing faculty clashes across classes and respecting each faculty member's daily limit.",
        "It also produces per-faculty timetables, a conflict and load report, an analytics chart and an Excel export, and is containerised with Docker and Gunicorn."
      ],
      resumeSummary: "Built a college admin panel that generates clash-free weekly timetables, placing multi-period labs first and preventing faculty clashes across classes. Includes faculty views, a conflict report and Excel export; containerised with Docker and Gunicorn.",
      tags: ["Python", "Flask", "PostgreSQL", "SQLite", "openpyxl", "Chart.js"],
      image: "assets/projects/timetable-generator.jpg",
      imageAlt: "A generated weekly timetable for class CSE-A, with a break after period 3 and a three-period lab block",
      screenshots: [],
      github: "https://github.com/indramadesh/Timetable_Aplus",
      demo: "",
      links: []
    },
    {
      title: "Smart Classroom Attendance",
      year: "2026",
      status: "In progress",
      description: [
        "An attendance prototype. A teacher starts a timed class session and displays a short-lived QR code; a student scans it and is verified with a face check that runs in the browser, so only the face embedding is sent to the server."
      ],
      resumeSummary: "Prototyping a QR and face-verification attendance system with time-limited class sessions and in-browser face recognition.",
      tags: ["React", "Node.js", "Express", "PostgreSQL", "face-api.js", "html5-qrcode"],
      image: "",                               // no screenshot yet: shows "Screenshot coming soon"
      imageAlt: "",
      screenshots: [],
      github: "",
      demo: "",
      links: []
    }
  ],

  /* ---------------- Technical skills (Skills page + Resume page) ----------------
     usedIn: project titles where you used these skills (shown as evidence)       */
  skills: [
    { group: "Languages",            items: ["Python", "JavaScript", "TypeScript", "SQL", "Kotlin", "R"],
      usedIn: ["CyberShield 360", "Restaurant OS", "SmartQR Restaurant OS", "Smart Timetable Generator", "SKILLRAACE internship"] },
    { group: "Backend",              items: ["FastAPI", "NestJS", "Flask", "Node.js", "Express", "REST APIs", "Server-Sent Events", "JWT authentication", "OAuth", "Role-based access control"],
      usedIn: ["CyberShield 360", "Restaurant OS", "SmartQR Restaurant OS", "Smart Timetable Generator", "Smart Classroom Attendance"] },
    { group: "Frontend & Apps",      items: ["React", "Vite", "Tailwind CSS", "TanStack Query", "HTML", "CSS", "Progressive Web Apps", "Chrome extensions", "Android (Kotlin)"],
      usedIn: ["CyberShield 360", "Restaurant OS", "SmartQR Restaurant OS", "Smart Classroom Attendance"] },
    { group: "Databases",            items: ["PostgreSQL", "Row-level security (multi-tenancy)", "Prisma", "SQLite", "SQLAlchemy", "Alembic"],
      usedIn: ["CyberShield 360", "Restaurant OS", "SmartQR Restaurant OS", "Smart Timetable Generator"] },
    { group: "AI, Data & Computer Vision", items: ["OpenCV", "Pandas", "NumPy", "Random Forest (R)", "face-api.js", "Tableau", "Excel", "Google Sheets"],
      usedIn: ["CyberShield 360", "Smart Classroom Attendance", "SKILLRAACE internship"] },
    { group: "Security",             items: ["Password hashing", "SSRF protection", "PII redaction", "Rate limiting", "Audit logging", "Signed installers & licences"],
      usedIn: ["CyberShield 360", "Restaurant OS"] },
    { group: "Testing & DevOps",     items: ["pytest", "Vitest", "Playwright", "Docker", "Gunicorn", "Render", "Git", "GitHub Actions", "GitHub Pages"],
      usedIn: ["CyberShield 360", "SmartQR Restaurant OS", "Smart Timetable Generator"] }
  ],

  /* ---------------- Education (Skills page + Resume page) ---------------- */
  education: [
    {
      period: "Expected 2027",
      institution: "Siddhartha Institute of Science and Technology",
      degree: "B.Tech in Computer Science and Engineering (AI & Data Science)",
      location: "Puttur, Andhra Pradesh",
      details: "CGPA: 8.1"                     // optional, e.g. relevant coursework
    }
  ],

  /* ---------------- Achievements & certifications (Skills page) ----------------
     The section is hidden while this list is empty. Example to copy:
     { title: "Python for Everybody", issuer: "Coursera", date: "2025",
       url: "https://www.coursera.org/verify/...", description: "" },             */
  achievements: [
    { title: "Machine Learning with AI Intern", issuer: "SKILLRAACE", date: "May - Jun 2026",
      url: "",
      description: "Two-month internship. Built a student-performance prediction prototype (Pass/Fail classification with a Random Forest in R). Certificate ID: SR26J07." },
    { title: "Google Data Analytics", issuer: "Coursera", date: "", url: "", description: "" },
    { title: "Full Stack Development", issuer: "SmartBridge", date: "", url: "", description: "" }
  ],

  /* ---------------- Extra links (Skills page "Links" section) ----------------
     Your social links, email and resume are listed automatically.             */
  links: [
    { label: "CyberShield 360 live demo", url: "https://cybershield360-ae6b.onrender.com" },
    { label: "CyberShield 360 source", url: "https://github.com/indramadesh/CyberShield360" },
    { label: "Smart Timetable Generator source", url: "https://github.com/indramadesh/Timetable_Aplus" }
  ],

  /* ---------------- Contact page ---------------- */
  contact: {
    intro: "Looking forward to hearing from you"
  }
};
