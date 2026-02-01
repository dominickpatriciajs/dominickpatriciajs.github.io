export const siteConfig = {
  name: "Dominick Alvarez",
  initials: "D",
  title: "M.Sc. Computer Science student at PUCP | Software Developer at BBVA Peru",
  description:
    "Software Developer & AI Researcher. I believe that the synergy between software engineering and artificial intelligence is key to building the systems of tomorrow — and I bring hands-on experience in both.",
  resumePath: "/resume.pdf",
  location: "Lima, Peru",
  availability: "Open to remote opportunities & international collaborations",
  links: {
    email: "your@email.com",
    linkedin: "https://linkedin.com/in/your-linkedin",
    github: "https://github.com/your-github",
    scholar: "https://scholar.google.com/your-profile",
  },
};

export const aboutText = {
  paragraph1:
    "I'm a Computer Science M.Sc. student at PUCP and Software Developer at BBVA Peru. I combine academic research in AI with industry-grade software engineering to build systems that are both intelligent and production-ready.",
  paragraph2:
    "My research focuses on deep learning applied to precision agriculture and computer vision. Beyond research, I'm passionate about leveraging technology for social impact and environmental sustainability.",
};

export const aboutDetails = [
  { label: "Education", value: "M.Sc. Computer Science, PUCP" },
  { label: "Exchange", value: "University of Warsaw — Fall 2026" },
  { label: "Work", value: "Software Developer, BBVA Peru" },
  { label: "Research", value: "TU Braunschweig Collaboration" },
];

export const techStack: Record<string, string[]> = {
  "AI & ML": ["Python", "PyTorch", "HuggingFace", "OpenCV"],
  "Web Dev": ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  Backend: ["Java", "Node.js", "SQL", "MongoDB"],
  Tools: ["Docker", "Git", "Linux", "Vite"],
};

export const researchProjects = [
  {
    title: "STN Image Registration",
    description:
      "Semi-supervised framework for multitemporal agricultural UAV image registration. Achieved 95.2% registration accuracy, outperforming classical methods (SIFT, ORB) by 12.4% on challenging multitemporal scenarios.",
    tags: ["PyTorch", "OpenCV", "Computer Vision"],
    status: "IGARSS 2026",
    icon: "🛰️",
    link: "#",
  },
  {
    title: "Spanish-Shipibo-Konibo NMT",
    description:
      "Low-resource neural machine translation achieving 32.6 BLEU score with only 5K parallel sentences, improving baseline by 18.3% through data augmentation techniques.",
    tags: ["HuggingFace", "NLLB-200", "NLP"],
    status: "Completed",
    icon: "🗣️",
    link: "#",
  },
];

export const publication = {
  title:
    "Semi-supervised Framework for Multitemporal Agricultural Image Registration using STN",
  venue: "IGARSS 2026 — Student Paper Competition",
  link: "#",
};

export const devProjects = [
  {
    title: "Project Name 1",
    description:
      "Brief description. Reduced load time by 40% and improved user engagement by 25% through SSR optimization.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    link: "#",
    icon: "🚀",
  },
  {
    title: "Project Name 2",
    description:
      "Brief description. Handled 10K+ daily active users with 99.9% uptime and sub-200ms response times.",
    tags: ["React", "TypeScript", "MongoDB"],
    link: "#",
    icon: "⚡",
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "BBVA Peru",
    period: "Current",
    description:
      "Building and maintaining microservices serving 2M+ customers. Reduced API response time by 35% through query optimization and caching strategies.",
  },
  {
    role: "Research Collaborator",
    company: "TU Braunschweig",
    period: "Collaboration",
    description:
      "International research on precision agriculture. Processed 500+ multispectral UAV images and developed automated pipelines reducing preprocessing time by 60%.",
  },
];

export const contactLinks = [
  {
    icon: "📧",
    label: "Email",
    value: "your@email.com",
    href: "mailto:your@email.com",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "/in/your-linkedin",
    href: "https://linkedin.com/in/your-linkedin",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "@your-github",
    href: "https://github.com/your-github",
  },
  {
    icon: "📄",
    label: "Google Scholar",
    value: "Publications",
    href: "#",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
