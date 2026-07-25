import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate, animate } from "framer-motion";
import { ArrowRight, Sparkles, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

function useCountUp(target, start) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, target, {
      duration: 1.3,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, target]);
  return value;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Cursor spotlight — tasteful, subtle radial glow that follows the pointer.
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotXSpring = useSpring(spotX, { stiffness: 120, damping: 20, mass: 0.4 });
  const spotYSpring = useSpring(spotY, { stiffness: 120, damping: 20, mass: 0.4 });
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${spotXSpring}px ${spotYSpring}px, rgba(138,79,184,0.10), transparent 70%)`;

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
  }, []);

  const handlePointerMove = (e) => {
    if (reduceMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const studentsReached = useCountUp(500, mounted);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden bg-soft-purple"
    >
      {/* cursor spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 sm:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}

      {/* subtle background accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-acm-purple-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-acm-lavender-200/40 blur-3xl" />

      <div className="container-page relative py-20 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="section-heading-eyebrow inline-flex items-center gap-1.5">
              <Sparkles size={13} /> RAIT Student Chapter
            </span>

            <h1 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-acm-navy">
              Empowering{" "}
              <span className="bg-gradient-to-r from-acm-purple-600 to-acm-lavender-600 bg-clip-text text-transparent">
                Women in Tech
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-acm-charcoal/75 leading-relaxed max-w-xl">
              ACM-W RAIT is a community of students building technical skill,
              confidence, and connection — through workshops, hackathons, and
              mentorship that support women pursuing careers in technology.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <Link to="/contact" className="btn-primary text-base px-7 py-3.5">
                Join ACM-W <ArrowRight size={18} />
              </Link>
              <Link to="/events" className="btn-secondary text-base px-7 py-3.5">
                Explore Events
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-acm-charcoal/60">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-acm-purple-500" />
                Chapter of ACM, est. Global 1947
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover border border-acm-purple-100/60">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop"
                alt="ACM-W RAIT members collaborating at a workshop"
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-acm-navy/40 via-transparent to-transparent" />
            </div>

            {/* floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -3 }}
              className="absolute -bottom-6 -left-6 sm:-left-10 bg-white rounded-2xl shadow-card px-6 py-4 border border-acm-purple-100"
            >
              <p className="font-display font-bold text-2xl text-acm-purple-700">
                {studentsReached}+
              </p>
              <p className="text-xs text-acm-charcoal/60 font-medium">Students Reached</p>
            </motion.div>

            {/* floating upcoming event card */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              whileHover={{ y: -3 }}
              className="hidden sm:flex absolute -top-6 -right-6 lg:-right-10 items-center gap-3 bg-white rounded-2xl shadow-card px-5 py-3.5 border border-acm-purple-100 max-w-[220px]"
            >
              <div className="h-9 w-9 shrink-0 rounded-lg bg-acm-purple-100 text-acm-purple-700 flex items-center justify-center">
                <CalendarDays size={17} />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-acm-purple-500">
                  Upcoming
                </p>
                <p className="text-sm font-semibold text-acm-navy leading-tight">
                  Code Her 2026
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
