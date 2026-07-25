import { motion } from "framer-motion";

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="relative bg-soft-purple border-b border-acm-purple-100 py-16 sm:py-20">
      <div className="container-page text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow && <span className="section-heading-eyebrow">{eyebrow}</span>}
          <h1 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-acm-navy">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl mx-auto text-acm-charcoal/65 leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
