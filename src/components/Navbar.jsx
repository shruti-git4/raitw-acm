import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Domains", to: "/domains" },
  { label: "Events", to: "/events" },
  { label: "Team", to: "/team" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-soft border-b border-acm-purple-100"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className={`container-page flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14 lg:h-16" : "h-16 lg:h-20"}`}>
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className={`rounded-lg bg-gradient-to-br from-acm-purple-600 to-acm-lavender-600 flex items-center justify-center text-white font-display font-bold shadow-soft group-hover:scale-105 transition-all duration-300 ${scrolled ? "h-8 w-8 text-xs" : "h-9 w-9 lg:h-10 lg:w-10 text-sm"}`}>
            W
          </div>
          <div className="leading-tight">
            <p className="font-display font-bold text-acm-navy text-sm lg:text-base">
              RAIT ACM-W
            </p>
            <p className={`text-acm-purple-500 font-medium tracking-wide transition-all duration-300 overflow-hidden ${scrolled ? "text-[0px] lg:text-[10px] h-0 lg:h-auto" : "text-[10px] lg:text-xs"}`}>
              Student Chapter
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "text-acm-purple-700"
                      : "text-acm-charcoal/70 hover:text-acm-purple-700 hover:bg-acm-purple-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute left-4 right-4 -bottom-0.5 h-0.5 bg-acm-purple-600 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link to="/contact" className="btn-primary">
            Join Us
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-lg text-acm-purple-700 hover:bg-acm-purple-50 transition-colors"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-acm-purple-100 bg-white"
          >
            <ul className="container-page py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-acm-purple-50 text-acm-purple-700"
                          : "text-acm-charcoal/80 hover:bg-acm-purple-50 hover:text-acm-purple-700"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Join Us
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
