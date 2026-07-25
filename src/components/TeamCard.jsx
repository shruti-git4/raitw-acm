import { motion } from "framer-motion";
import { Linkedin, Github, Instagram } from "lucide-react";

export default function TeamCard({ member, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group relative rounded-2xl overflow-hidden border border-acm-purple-100 bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="relative h-56 overflow-hidden bg-acm-purple-50">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-acm-navy/70 via-acm-navy/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <div className="flex items-center gap-2.5">
            {[
              { Icon: Linkedin, href: member.linkedin },
              { Icon: Github, href: member.github },
              { Icon: Instagram, href: member.instagram },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 rounded-full bg-white/90 text-acm-purple-700 flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 translate-y-2 group-hover:translate-y-0"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 text-center">
        <h3 className="font-display font-bold text-base text-acm-navy">
          {member.name}
        </h3>
        <p className="mt-1 text-sm text-acm-purple-600 font-medium">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}
