import profilePhoto from "../assets/images/profile.jpeg";
import cvFile from "../assets/documents/RanjitRai_CV.pdf";
import websiteDevCert from "../assets/certificates/website-development.jpeg";

export const profile = {
  name: "Ranjit Rai",
  role: "Full-Stack Developer",
  tagline:
    "I build responsive React interfaces and dependable backends with Java and .NET, with a strong focus on testing and code quality.",
  location: "Dhapakhel, Lalitpur, Nepal",
  email: "ranjitrai3456@gmail.com",
  phone: "+977 9706094313",
  photo: profilePhoto,
  cv: cvFile,
  cvFileName: "RanjitRai_CV.pdf",
  available: true,
  about: [
    "I'm a Software Engineering student at the University of Bedfordshire (via Patan College for Professional Studies) with hands-on experience in both frontend and backend web development.",
    "I enjoy building responsive user interfaces, developing backend functionality, working with databases, debugging applications and solving real software engineering problems. I've worked as a React Developer & QA, and as a Software Development Intern on full-stack applications.",
    "I'm looking for opportunities to grow as a Full-Stack Developer while continuing to sharpen my web development and software engineering skills.",
  ],
  city: "Kathmandu",
  current: { role: "React Developer & QA", company: "Akmemis" },
  stats: [
    { value: "2+", label: "Industry Roles" },
    { value: "5+", label: "Projects Built" },
  ],
};

export type Feature = {
  title: string;
  text: string;
  icon: "code" | "devices" | "shield";
  tone: "teal" | "moss" | "clay";
};

export const features: Feature[] = [
  {
    title: "Clean Code",
    text: "Readable, well-structured code built on OOP principles and proven design patterns.",
    icon: "code",
    tone: "teal",
  },
  {
    title: "Responsive UI",
    text: "Interfaces that look sharp and work smoothly on phones, tablets and desktops.",
    icon: "devices",
    tone: "moss",
  },
  {
    title: "Tested & Reliable",
    text: "Hands-on QA experience, so features are tested thoroughly before they ship.",
    icon: "shield",
    tone: "clay",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/RanjiRai", icon: "github" },
  { label: "Email", href: "mailto:ranjitrai3456@gmail.com", icon: "mail" },
] as const;

export type Tech = {
  name: string;
  icon: string;
  mono?: boolean;
};

export type TechGroup = {
  title: string;
  description: string;
  items: Tech[];
};

export const techStack: TechGroup[] = [
  {
    title: "Languages",
    description: "Core languages I write day to day.",
    items: [
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cplusplus" },
      { name: "C#", icon: "csharp" },
    ],
  },
  {
    title: "Frontend",
    description: "Responsive, accessible user interfaces.",
    items: [
      { name: "React", icon: "react" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Backend",
    description: "APIs, business logic and integrations.",
    items: [
      { name: ".NET", icon: "dotnetcore" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", mono: true },
    ],
  },
  {
    title: "Databases",
    description: "Relational data modelling and SQL.",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    title: "Tools & Platforms",
    description: "Version control, IDEs, testing and deployment.",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", mono: true },
      { name: "VS Code", icon: "vscode" },
      { name: "IntelliJ IDEA", icon: "intellij" },
      { name: "Eclipse", icon: "eclipse" },
      { name: "Jira", icon: "jira" },
      { name: "Postman", icon: "postman" },
      { name: "Vercel", icon: "vercel", mono: true },
    ],
  },
];

export const practices = [
  "Object-Oriented Programming",
  "Design Patterns",
  "MVC",
  "REST APIs",
  "JDBC",
  "Responsive Design",
  "Software Testing & QA",
  "SDLC",
];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  points: string[];
  link?: {
    label: string;
    href: string;
  };
};

export const experience: TimelineItem[] = [
  {
    title: "React Developer & QA",
    org: "Akmemis",
    period: "2026",
    points: [
      "Developed and maintained responsive frontend features using React and improved user interfaces.",
      "Performed functional testing and QA to find bugs, usability issues and unexpected behaviour.",
      "Collaborated on debugging and feature improvements to keep the web app reliable and user-friendly.",
    ],
  },
  {
    title: "Software Development Intern",
    org: "Metahorizon Company",
    period: "2025",
    points: [
      "Assisted in developing and maintaining full-stack web applications and internal software tools.",
      "Built frontend interfaces and user-facing features with attention to responsive, usable design.",
      "Supported backend development, application logic, database integration and API work.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    title: "BSc (Hons) Software Engineering",
    org: "University of Bedfordshire (via Patan College for Professional Studies)",
    period: "2025 – Present",
    points: [],
  },
  {
    title: "Higher Secondary Education (Science)",
    org: "Pinnacle College, Kathmandu",
    period: "2022 – 2024",
    points: ["GPA: 3.24"],
  },
];

export const certificates: TimelineItem[] = [
  {
    title: "Website Development",
    org: "CodeX Swift",
    period: "31 October 2024",
    points: [
      "Completed the Frontend Development Course, covering HTML, CSS, JavaScript, responsive design, and modern web development practices.",
    ],
    link: {
      label: "View certificate",
      href: websiteDevCert,
    },
  },
];

export const projectCategories = ["All", "Full-Stack", "Frontend", "Backend"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    title: "RecipeNest",
    category: "Full-Stack",
    description:
      "A responsive recipe web application with a clean React + Tailwind interface and backend functionality implemented using .NET and C++.",
    tech: ["React", "Tailwind CSS", ".NET", "C++"],
    github: "https://github.com/RanjiRai/RecipeNest.git",
  },
  {
    title: "Clothing E-commerce Website",
    category: "Frontend",
    description:
      "A responsive clothing store with product browsing, category views and a user-friendly shopping experience.",
    tech: ["React", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/RanjiRai/ClothingEcommerceWebsite.git",
  },
  {
    title: "Taxi Booking System",
    category: "Full-Stack",
    description:
      "A Python Tkinter desktop application backed by SQLite with customer registration, trip booking, driver assignment, payments, and role-based dashboards for admins, drivers, and customers.",
    tech: ["Python", "Tkinter", "SQLite"],
    github: "https://github.com/RanjiRai/Taxi-Booking-system",
  },
  {
    title: "Medical Management System",
    category: "Full-Stack",
    description:
      "A JavaFX clinic management application backed by MySQL via JDBC, featuring authentication and role-based dashboards for admins, doctors, and patients to manage records and appointments.",
    tech: ["Java", "JavaFX", "MySQL", "JDBC"],
    github: "https://github.com/RanjiRai/MedicalManagmentSystem",
  },
  {
    title: "This Portfolio",
    category: "Full-Stack",
    description:
      "Personal portfolio with dark/light theme, a typed Express API and a contact form that sends email through Nodemailer. Deployed on Vercel.",
    tech: ["React", "TypeScript", "Express", "Nodemailer", "Vercel"],
    github: "https://github.com/RanjiRai/portfolio.git",
  },
];
