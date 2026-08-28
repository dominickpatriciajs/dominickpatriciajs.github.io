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
    email: "patricia.alvarez@pucp.edu.com",
    linkedin: "https://www.linkedin.com/in/dominick-patricia-alvarez-rojas-4973bb193/",
    github: "https://github.com/dominickpatriciajs",
    scholar: "https://orcid.org/0009-0008-5567-2185",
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
  { label: "Exchange", value: "University of Warsaw - Poland" },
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
    title: "Project Soon",
    description:
      "Coming a novel project implemented soon!",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    link: "#",
    icon: "🚀",
  },
  /*{
    title: "Project Name 2",
    description:
      "Brief description. Handled 10K+ daily active users with 99.9% uptime and sub-200ms response times.",
    tags: ["React", "TypeScript", "MongoDB"],
    link: "#",
    icon: "⚡",
  },*/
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
      "International research collaboration with TU Braunschweig (Germany) on precision agriculture. Developed a semi-supervised Spatial Transformer Network framework for aligning multitemporal multispectral UAV images of quinoa crops using 30 real field images. Designed synthetic dataset generation, multi-component loss functions, and benchmarked against classical methods (SIFT, ORB, RANSAC), achieving IoU of 0.80+. Accepted and presented as oral presentation at IEEE IGARSS 2026.",
  },
];

export const contactLinks = [
  {
    icon: "📧",
    label: "Email",
    value: "patricia.alvarez@pucp.edu.com",
    href: "mailto:your@email.com",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "dominick-patricia-alvarez-rojas-4973bb193",
    href: "https://www.linkedin.com/in/dominick-patricia-alvarez-rojas-4973bb193/",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "@dominickpatriciajs",
    href: "https://github.com/dominickpatriciajs",
  },
  {
    icon: "📄",
    label: "Orcid",
    value: "Publications",
    href: "https://orcid.org/0009-0008-5567-2185",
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
