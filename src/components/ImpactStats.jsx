import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { impactStats } from "../data/stats";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-heading-eyebrow">Our Impact</span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-acm-navy">
            Growing a community that builds together
          </h2>
          <p className="mt-4 text-acm-charcoal/65 leading-relaxed">
            Every workshop, hackathon, and project reflects our commitment to
            making technology more accessible for women at RAIT.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {impactStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-2xl border border-acm-purple-100 bg-gradient-to-br from-white to-acm-purple-50/40 p-6 sm:p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-11 w-11 rounded-xl bg-acm-purple-100 text-acm-purple-700 flex items-center justify-center mb-4 group-hover:bg-acm-purple-700 group-hover:text-white transition-colors duration-300">
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-acm-navy">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm text-acm-charcoal/65 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
