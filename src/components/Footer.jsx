import { Link } from "react-router-dom";
import { Instagram, Linkedin, Github, Mail, MapPin, Phone, Heart } from "lucide-react";

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "Domains", to: "/domains" },
  { label: "Events", to: "/events" },
  { label: "Team", to: "/team" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const resourceLinks = [
  { label: "ACM Global", href: "https://www.acm.org/" },
  { label: "ACM-W Global", href: "https://women.acm.org/" },
  { label: "RAIT Official Website", href: "https://www.rait.ac.in/" },
];

const socials = [
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Github, href: "#", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="relative bg-acm-navy text-white/80">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-acm-purple-950/40 to-transparent" />

      <div className="container-page relative py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-acm-purple-500 to-acm-lavender-500 flex items-center justify-center text-white font-display font-bold text-sm">
                W
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm">RAIT ACM-W</p>
                <p className="text-xs text-white/50">Student Chapter</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/55 leading-relaxed">
              Empowering women in computing through community, mentorship,
              and hands-on technical experience at RAIT.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-acm-purple-600 hover:text-white transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wide uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/55 hover:text-acm-purple-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wide uppercase mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-white/55 hover:text-acm-purple-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wide uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5 text-sm text-white/55">
                <MapPin size={16} className="mt-0.5 shrink-0 text-acm-purple-400" />
                Ramrao Adik Institute of Technology, Sector 7, Nerul, Navi Mumbai, Maharashtra 400706
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/55">
                <Mail size={16} className="shrink-0 text-acm-purple-400" />
                <a href="mailto:acmw@rait.ac.in" className="hover:text-acm-purple-300 transition-colors">
                  acmw@rait.ac.in
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/55">
                <Phone size={16} className="shrink-0 text-acm-purple-400" />
                <span>+91 22 2770 4000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} RAIT ACM-W Student Chapter. All rights reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1.5">
            Built with <Heart size={12} className="text-acm-purple-400 fill-acm-purple-400" /> by the RAIT ACM-W Web Team
          </p>
        </div>
      </div>
    </footer>
  );
}
