import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";

export default function EventCard({ event, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group flex flex-col rounded-2xl overflow-hidden border border-acm-purple-100 bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-acm-purple-700 shadow-sm">
            {event.category}
          </span>
        </div>
        {event.status === "upcoming" && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-acm-purple-700 text-white shadow-sm">
              Upcoming
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-acm-purple-600 mb-2.5">
          <Calendar size={13} />
          {event.displayDate}
        </div>

        <h3 className="font-display font-bold text-lg text-acm-navy leading-snug">
          {event.title}
        </h3>

        <p className="mt-2 text-sm text-acm-charcoal/65 leading-relaxed line-clamp-3 flex-1">
          {event.description}
        </p>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-acm-charcoal/50">
          <MapPin size={13} />
          {event.location}
        </div>

        <button className="mt-5 inline-flex items-center justify-center gap-1.5 w-full rounded-xl border border-acm-purple-200 px-4 py-2.5 text-sm font-semibold text-acm-purple-700 hover:bg-acm-purple-50 hover:border-acm-purple-400 transition-colors duration-200">
          View Details <ArrowUpRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
