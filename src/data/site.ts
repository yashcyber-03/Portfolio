// EDIT HERE: all contact details and social links live in this one file.
export const site = {
  brand: "YASH® DIGITAL",
  name: "Yash Supare",
  tagline: "Turning ideas into digital experiences.",
  email: "yashsupare913@gmail.com",
  github: "https://github.com/yashcyber-03",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// EDIT HERE: live/details = URLs ("" sends visitors to the details popup / contact form). image = path like "/projects/cafe.webp" ("" shows the generated mockup).
export const projects = [
  { n: "01", name: "QORA AI", desc: "An interactive AI assistant experience featuring personalized conversations, voice interaction, and smart suggestions.", category: "AI / Web Development", tech: ["React", "AI API", "JavaScript"], live: "https://qora-seven.vercel.app/", details: "https://github.com/yashcyber-03/Qora", image: "/projects/qora.png" },
  { n: "02", name: "Cafe Website", desc: "A modern cafe website with digital QR menu, customer ordering, and an admin dashboard.", category: "Web Design / Full-Stack Development", tech: ["React", "Firebase", "JavaScript"], live: "https://brew-and-bean-sable.vercel.app/", details: "https://github.com/yashcyber-03/Brew-and-Bean", image: "/projects/brew-bean.png" },
  { n: "03", name: "Hospital Management System", desc: "A healthcare management platform designed to simplify hospital operations and patient management.", category: "Web Application", tech: ["React", "JavaScript", "Database"], live: "https://hospital-management-system-pearl-rho.vercel.app/", details: "https://github.com/yashcyber-03/Hospital-Management", image: "/projects/hospital.png" },
  { n: "04", name: "Medical Plus Pharmacy", desc: "A pharmacy management solution focused on inventory, medicine management, and streamlined operations.", category: "Web Application", tech: ["React", "Database"], live: "", details: "https://github.com/yashcyber-03/Medical-Plus-Pharmacy", image: "/projects/medical-plus.png" },
  { n: "05", name: "Daily Spend", desc: "A personal finance management application for tracking expenses, understanding spending habits, and managing budgets.", category: "Web Application", tech: ["React", "JavaScript", "Database"], live: "https://dailyspend-ten.vercel.app/", details: "https://github.com/yashcyber-03/DailySpend", image: "/projects/dailyspend.png" },
  { n: "06", name: "Daily Desk", desc: "A free, privacy-friendly toolbox of 35+ browser-based tools for PDFs, images, calculators, text and productivity, with no sign-up and no file uploads.", category: "Web App, Productivity and Utility Tools", tech: ["Next.js 14, React, TypeScript, Tailwind CSS, pdf-lib, PDF.js, Canvas API, qrcode, Lucide icons, LocalStorage, Vercel"], live: "https://dailydesk-psi.vercel.app/", details: "https://github.com/yashcyber-03/DailyDesk", image: "/projects/dailydesk.png" },
  { n: "07", name: "Task Flow", desc: "TaskFlow is a task management web app that helps users plan, track and complete tasks, with progress charts, reminders and a focus timer.", category: "Productivity / Web Application", tech: ["React, JavaScript, Tailwind CSS, Vite, Recharts, React Router, Firebase Authentication, Cloud Firestore"], live: "https://task-flow-mocha-one-13.vercel.app/", details: "https://github.com/yashcyber-03/TaskFlow", image: "/projects/taskflow.png" },
  { n: "08", name: "Lets's Travel", desc: "A travel discovery website to explore places across India, with trip guides, the best time to visit, an interactive map and a wishlist.", category: "Web Development (Travel & Tourism)", tech: ["HTML, CSS, JavaScript, React, Vite, GSAP, Leaflet, Wikipedia API, Wikimedia Commons API, Esri World Imagery"], live: "https://letstravel-kappa.vercel.app/", details: "https://github.com/yashcyber-03/Let-s-Travel", image: "/projects/letstravel.png" },
  { n: "09", name: "Red Line", desc: "A responsive performance car showcase where you can browse 27 cars, compare any two and save your favourites.", category: "Web Development (Frontend)", tech: ["HTML, CSS, JavaScript, React, Vite, GSAP (ScrollTrigger), Lucide React icons Vercel"], live: "https://redline-jet-ten.vercel.app/", details: "https://github.com/yashcyber-03/RedLine", image: "/projects/redline.png" },
];

export const services = [
  { n: "01", icon: "globe", title: "Business Websites", desc: "Professional websites that establish a strong online presence." },
  { n: "02", icon: "coffee", title: "Restaurant & Cafe Websites", desc: "Digital menus, QR ordering systems, and restaurant websites." },
  { n: "03", icon: "user", title: "Portfolio Websites", desc: "Personal branding websites for creators and professionals." },
  { n: "04", icon: "rocket", title: "Landing Pages", desc: "Conversion-focused landing pages for products and businesses." },
  { n: "05", icon: "dash", title: "Admin Dashboards", desc: "Custom web dashboards to manage business operations and information." },
];

export const stack = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
  { group: "Backend & Database", items: ["Firebase", "MySQL"] },
  { group: "Tools", items: ["VS Code", "GitHub", "Figma", "Vercel"] },
];

export const process = [
  { n: "01", t: "Discover", d: "Understand the business, goals, and requirements." },
  { n: "02", t: "Design", d: "Create the visual direction and website structure." },
  { n: "03", t: "Develop", d: "Build responsive, functional, and optimized websites." },
  { n: "04", t: "Deliver", d: "Test, deploy, and provide the finished website." },
];

export const why = ["Modern and responsive designs", "Business-focused solutions", "Attention to detail", "User-friendly interfaces", "Clean development approach", "Direct communication"];

export const projectTypes = ["Business Website", "Cafe / Restaurant Website", "Portfolio Website", "Landing Page", "Admin Dashboard", "Other"];
export const budgets = ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000+", "Not sure yet"];
