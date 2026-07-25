import { motion } from "framer-motion";
import { Code2, Palette, ClipboardList, Megaphone, CheckCircle2 } from "lucide-react";

const iconMap = { Code2, Palette, ClipboardList, Megaphone };

// Static Tailwind class maps per accent — kept explicit so Tailwind's
// content scanner can detect and generate these classes at build time.
const accentStyles = {
  purple: {
    iconBg: "bg-acm-purple-100 text-acm-purple-700",
    iconBgHover: "group-hover:bg-acm-purple-700 group-hover:text-white",
    border: "hover:border-acm-purple-300",
    tagline: "text-acm-purple-600",
    check: "text-acm-purple-500",
    skillBg: "bg-acm-purple-50 text-acm-purple-700 border-acm-purple-100",
    skillBgHover: "group-hover:bg-acm-purple-100",
    topBar: "bg-acm-purple-500",
  },
  pink: {
    iconBg: "bg-pink-100 text-pink-700",
    iconBgHover: "group-hover:bg-pink-600 group-hover:text-white",
    border: "hover:border-pink-300",
    tagline: "text-pink-600",
    check: "text-pink-500",
    skillBg: "bg-pink-50 text-pink-700 border-pink-100",
    skillBgHover: "group-hover:bg-pink-100",
    topBar: "bg-pink-400",
  },
  blue: {
    iconBg: "bg-blue-100 text-blue-700",
    iconBgHover: "group-hover:bg-blue-600 group-hover:text-white",
    border: "hover:border-blue-300",
    tagline: "text-blue-600",
    check: "text-blue-500",
    skillBg: "bg-blue-50 text-blue-700 border-blue-100",
    skillBgHover: "group-hover:bg-blue-100",
    topBar: "bg-blue-400",
  },
  lavender: {
    iconBg: "bg-acm-lavender-100 text-acm-lavender-700",
    iconBgHover: "group-hover:bg-acm-lavender-600 group-hover:text-white",
    border: "hover:border-acm-lavender-300",
    tagline: "text-acm-lavender-600",
    check: "text-acm-lavender-500",
    skillBg: "bg-acm-lavender-50 text-acm-lavender-700 border-acm-lavender-100",
    skillBgHover: "group-hover:bg-acm-lavender-100",
    topBar: "bg-acm-lavender-400",
  },
};

export default function DomainCard({ domain, index = 0 }) {
  const Icon = iconMap[domain.icon] || Code2;
  const accent = accentStyles[domain.accent] || accentStyles.purple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className={`group relative rounded-2xl border border-acm-purple-100 bg-white p-7 pt-8 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden ${accent.border}`}
    >
      {/* accent top bar — unique per domain */}
      <span className={`absolute top-0 left-0 right-0 h-1 ${accent.topBar}`} />

      <div className="flex items-start justify-between">
        <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${accent.iconBg} ${accent.iconBgHover}`}>
          <Icon size={22} strokeWidth={2.2} />
        </div>
      </div>

      <h3 className="mt-5 font-display font-bold text-xl text-acm-navy">
        {domain.title}
      </h3>
      <p className={`mt-1.5 text-sm font-medium ${accent.tagline}`}>
        {domain.tagline}
      </p>
      <p className="mt-3 text-sm text-acm-charcoal/65 leading-relaxed">
        {domain.description}
      </p>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-acm-charcoal/50 mb-2.5">
          What we do
        </p>
        <ul className="space-y-1.5">
          {domain.activities.map((activity) => (
            <li key={activity} className="flex items-start gap-2 text-sm text-acm-charcoal/75">
              <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${accent.check}`} />
              {activity}
            </li>
          ))}
        </ul>
      </div>

      {/* Skills — revealed more prominently on hover */}
      <div className="mt-5 pt-5 border-t border-acm-purple-100">
        <p className="text-xs font-semibold uppercase tracking-wide text-acm-charcoal/50 mb-2.5">
          Skills
        </p>
        <div className="flex flex-wrap gap-2">
          {domain.skills.map((skill) => (
            <span
              key={skill}
              className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-colors duration-300 ${accent.skillBg} ${accent.skillBgHover}`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
