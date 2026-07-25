import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import ImpactStats from "../components/ImpactStats";
import DomainCard from "../components/DomainCard";
import EventCard from "../components/EventCard";
import { domains } from "../data/domains";
import { events } from "../data/events";

export default function Home() {
  const upcomingEvents = events.filter((e) => e.status === "upcoming").slice(0, 3);
  const latestPastEvent = events.find((e) => e.status === "past");
  const featuredDomains = domains.slice(0, 4);

  return (
    <>
      <Hero />
      <ImpactStats />

      {/* Domains preview */}
      <section className="py-20 lg:py-24 bg-acm-purple-50/40">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="section-heading-eyebrow">What We Do</span>
              <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-acm-navy">
                Explore our domains
              </h2>
              <p className="mt-3 text-acm-charcoal/65 max-w-lg leading-relaxed">
                Four teams, one mission — giving every member a place to grow
                technical, creative, and leadership skills.
              </p>
            </div>
            <Link
              to="/domains"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-acm-purple-700 hover:text-acm-purple-800 transition-colors shrink-0"
            >
              View all domains <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDomains.map((domain, i) => (
              <DomainCard key={domain.id} domain={domain} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Events preview */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="section-heading-eyebrow">Stay Involved</span>
              <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-acm-navy">
                Upcoming events
              </h2>
              <p className="mt-3 text-acm-charcoal/65 max-w-lg leading-relaxed">
                Join our workshops, hackathons, and talks — open to all
                students, regardless of experience level.
              </p>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-acm-purple-700 hover:text-acm-purple-800 transition-colors shrink-0"
            >
              View all events <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>

          {latestPastEvent && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-acm-purple-100 bg-acm-purple-50/50 px-6 py-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-acm-purple-500">
                  Recent Highlight
                </span>
                <span className="h-1 w-1 rounded-full bg-acm-purple-300" />
                <p className="font-display font-semibold text-acm-navy">
                  {latestPastEvent.title}
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-acm-purple-700 hover:text-acm-purple-800 transition-colors shrink-0"
              >
                View Gallery <ArrowRight size={15} />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA band */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-acm-purple-100 bg-soft-purple px-8 py-16 sm:py-20 text-center shadow-card"
          >
            <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-acm-purple-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-acm-lavender-200/40 blur-3xl" />

            <div className="relative">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-acm-navy max-w-2xl mx-auto">
                Ready to be part of the community?
              </h2>
              <p className="mt-4 text-acm-charcoal/65 max-w-xl mx-auto leading-relaxed">
                Whether you're just starting out or already building — there's
                a place for you in ACM-W RAIT.
              </p>
              <div className="mt-8">
                <Link to="/contact" className="btn-primary text-base px-7 py-3.5">
                  Get in touch <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
