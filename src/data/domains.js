// Static data describing each ACM-W domain/committee.
// `icon` refers to a lucide-react icon name resolved in DomainCard.jsx

export const domains = [
  {
    id: "technical",
    title: "Technical Domain",
    icon: "Code2",
    accent: "purple",
    tagline: "Building real projects and technical depth",
    description:
      "The Technical Domain is where members sharpen core engineering skills through project work, competitive programming, and applied AI/ML — turning classroom concepts into shipped software.",
    activities: ["Software development", "AI / ML projects", "Technical workshops", "Open-source contribution"],
    skills: ["React", "Python", "Git", "SQL"],
  },
  {
    id: "creative",
    title: "Creative Domain",
    icon: "Palette",
    accent: "pink",
    tagline: "Shaping how ACM-W looks, sounds, and feels",
    description:
      "The Creative Domain owns the chapter's visual identity and storytelling — from event branding to social content — ensuring every touchpoint reflects a professional, welcoming community.",
    activities: ["Brand & identity design", "Poster & social media design", "Content writing", "Event photography"],
    skills: ["Figma", "Canva", "Illustrator", "Content Strategy"],
  },
  {
    id: "management",
    title: "Management Domain",
    icon: "ClipboardList",
    accent: "blue",
    tagline: "Keeping every event and initiative on track",
    description:
      "The Management Domain coordinates logistics, sponsorships, and outreach — the operational backbone that turns an idea into a well-run event or campaign.",
    activities: ["Event planning & logistics", "Sponsorship outreach", "Vendor & budget coordination", "Cross-team scheduling"],
    skills: ["Project Planning", "Communication", "Budgeting", "Outreach"],
  },
  {
    id: "media",
    title: "Media & PR Domain",
    icon: "Megaphone",
    accent: "lavender",
    tagline: "Telling the ACM-W story to the world",
    description:
      "The Media & PR Domain manages public communication, press coverage, and community engagement — amplifying the chapter's work to students, alumni, and industry partners alike.",
    activities: ["Social media management", "Press & newsletter writing", "Community engagement", "Partnership communication"],
    skills: ["Copywriting", "Social Strategy", "Analytics", "Public Speaking"],
  },
];
