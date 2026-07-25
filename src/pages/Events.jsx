import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import EventCard from "../components/EventCard";
import { events, eventCategories } from "../data/events";

export default function Events() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return events;
    return events.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  const upcoming = filtered.filter((e) => e.status === "upcoming");
  const past = filtered.filter((e) => e.status === "past");

  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Events"
        description="From hands-on workshops to national hackathons — explore what's coming up and relive our past events."
      />

      <section className="py-14 bg-white border-b border-acm-purple-100">
        <div className="container-page flex flex-wrap gap-2.5 justify-center">
          {eventCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-acm-purple-700 text-white border-acm-purple-700 shadow-soft"
                  : "bg-white text-acm-charcoal/70 border-acm-purple-200 hover:border-acm-purple-400 hover:text-acm-purple-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="py-16 lg:py-20 bg-acm-purple-50/40">
          <div className="container-page">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-acm-navy mb-8">
              Upcoming
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 lg:py-20 bg-white">
        <div className="container-page">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-acm-navy mb-8">
            Past Events
          </h2>
          {past.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-acm-charcoal/50 text-center py-10"
            >
              No past events in this category yet.
            </motion.p>
          )}
        </div>
      </section>
    </>
  );
}
