export const profile = {
  brand: "Urwa",
  greeting: "Hello",
  name: "Urwa",
  role: "Software Engineer",
  bio: "I'm a B.Sc Software Engineering graduate from Punjab University (FCIT), currently working as a Junior .NET Developer at NKU Technologies, where I build enterprise full-stack applications with ASP.NET Core, Entity Framework, and SQL Server. Outside my day job, these projects are where I go deep on things I don't get to touch at work yet — Spark pipelines, dbt models, TSP solvers, event-driven microservices. I'm actively expanding into cloud (AWS, Azure) and applied AI (PyTorch, computer vision, LLM integration), and looking for backend or data engineering roles where I can keep building things end-to-end.",
  ctaPrimary: { label: "Got a project?", href: "#contact" },
  ctaSecondary: { label: "My resume", href: "/resume.pdf" },
  heroImage: { type: "image", src: "/images/profile.png" },
  email: "urwatul25@gmail.com",
  socials: {
    email: "mailto:urwatul25@gmail.com",
    github: "https://github.com/urwatulwusqa23",
    linkedin: "https://www.linkedin.com/in/urwa-tul-wusqa-725071262",
  },
  stats: [
    { value: "11+", label: "Completed Projects" },
    { value: "2+", label: "Years of experience" },
    { value: "250+", label: "Students led" },
  ],
  services: [
    { title: ".NET & Full-Stack Development", icon: "code" },
    { title: "Data Engineering", icon: "pipeline" },
    { title: "Applied AI", icon: "app" },
  ],
};

export const techStack = [
  "C#",
  ".NET",
  "Python",
  "TypeScript",
  "Angular",
  "React",
  "AWS",
  "Azure",
  "Docker",
  "Kafka",
  "RabbitMQ",
  "PySpark",
  "Airflow",
  "dbt",
  "PostgreSQL",
  "SQL Server",
  "Git",
  "GitHub",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    role: "Junior .NET Developer",
    org: "NKU Technologies",
    period: "Jan 2024 – Present",
    location: "Lahore, Pakistan",
    points: [
      "Design and implement RESTful APIs in ASP.NET Core with Entity Framework Core",
      "Build interactive dashboards using Angular, TypeScript, and Chart.js / PrimeNG",
      "Author and optimize complex SQL Server queries — grouped aggregations, indexed views",
      "Implement dual-mode CSS theming systems using custom-property architectures",
      "Participate in code reviews, sprint planning, and production debugging across the full stack",
    ],
    tags: ["ASP.NET Core", "Angular", "TypeScript", "SQL Server"],
  },
  {
    role: "Software Engineering Intern",
    org: "Nexium",
    period: "2023",
    location: "Lahore, Pakistan",
    points: [
      "Built frontend components and integrated REST APIs in a React-based application",
      "Delivered sprint tickets while learning production-grade coding standards",
      "Participated in agile ceremonies and collaborated with senior engineers on code quality",
    ],
    tags: ["React"],
  },
];

export const leadership = [
  {
    role: "President, Event Management Society",
    org: "Punjab University FCIT",
    period: "2025 – 2026",
    points: [
      "Led the university's primary technical events society — a 50+ student community",
      "Managed end-to-end planning of engineering workshops, hackathons, and industry speaker sessions",
      "Drove industry partnerships and coordinated guest speaker engagements",
    ],
  },
  {
    role: "General Secretary, Sports Society",
    org: "Punjab University FCIT",
    period: "2025 – 2026",
    points: [
      "Led the university's primary sports society — a 200+ student community",
      "Managed end-to-end planning of the university's mini-olympics",
    ],
  },
];

export const skillGroups = [
  { label: "Languages", items: ["C#", "Python", "TypeScript", "JavaScript", "C++"] },
  { label: "Frontend", items: ["React", "Angular", "HTML5", "CSS3", "Tailwind"] },
  {
    label: "Backend & Databases",
    items: ["ASP.NET Core", "FastAPI", "Node.js", "PostgreSQL", "MySQL", "SQLite"],
  },
  {
    label: "Messaging & Streaming",
    items: ["Kafka", "RabbitMQ"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Azure", "Docker", "GitHub Actions", "Git"],
  },
  {
    label: "AI / ML",
    items: ["PyTorch", "Computer Vision", "LLM Integration", "Prompt Engineering", "RAG"],
  },
];

export const achievements = [
  {
    title: "Microsoft AI Skills Fest 2026",
    detail: "Completed Microsoft's global AI skills challenge (June 2026) — Credly badge + exam voucher",
  },
  {
    title: "GitHub Pull Shark ×2",
    detail: "Consistently opening and merging pull requests that others review",
  },
  {
    title: "GitHub Quickdraw",
    detail: "Closing issues and PRs within minutes of opening",
  },
  {
    title: "Event Management Society President",
    detail: "Led a 200+ student community across two academic semesters",
  },
  {
    title: "Final Year Project — FitBot",
    detail: "AI fitness assistant with four integrated ML modules; presented to faculty panel",
  },
];

export const interests = [
  { label: "Competitive debating", icon: "🎤" },
  { label: "Event management & community building", icon: "🎪" },
  { label: "Sports & mini-olympics organizing", icon: "🏆" },
  { label: "Applied AI experiments", icon: "🤖" },
  { label: "Cloud & DevOps tinkering", icon: "☁️" },
];

export const beyondTheCode =
  "Outside of shipping code, I lead — I've run my university's Event Management Society as President and its Sports Society as General Secretary, planning everything from engineering hackathons to mini-olympics for communities of 200+ students. I'm also a committed debater, which turns out to be oddly good practice for arguing with a stack trace at 2am. If you want the short version: I like building things, organizing people, and being wrong in public until I'm not.";
