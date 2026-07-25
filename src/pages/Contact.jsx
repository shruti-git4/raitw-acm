import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Instagram, Linkedin, Github } from "lucide-react";
import PageHeader from "../components/PageHeader";

const infoCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    text: "Ramrao Adik Institute of Technology, Sector 7, Nerul, Navi Mumbai, Maharashtra 400706",
  },
  {
    icon: Mail,
    title: "Email Us",
    text: "acmw@rait.ac.in",
    href: "mailto:acmw@rait.ac.in",
  },
  {
    icon: Phone,
    title: "Call Us",
    text: "+91 22 2770 4000",
    href: "tel:+912227704000",
  },
];

const socials = [
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Github, href: "#", label: "GitHub" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend — static demo submission handler.
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Have a question, partnership idea, or want to get involved? We'd love to hear from you."
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-5 gap-10">
          {/* Info column */}
          <div className="lg:col-span-2 space-y-5">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const content = (
                <>
                  <div className="h-11 w-11 rounded-xl bg-acm-purple-100 text-acm-purple-700 flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-acm-navy">{card.title}</p>
                    <p className="mt-1 text-sm text-acm-charcoal/65 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </>
              );
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl border border-acm-purple-100 bg-white shadow-card p-6 flex items-start gap-4 hover:shadow-card-hover transition-shadow duration-300"
                >
                  {card.href ? (
                    <a href={card.href} className="flex items-start gap-4">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="rounded-2xl border border-acm-purple-100 bg-acm-purple-50/50 p-6"
            >
              <p className="font-display font-semibold text-acm-navy mb-3">Follow Us</p>
              <div className="flex items-center gap-3">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="h-10 w-10 rounded-lg bg-white border border-acm-purple-200 text-acm-purple-700 flex items-center justify-center hover:bg-acm-purple-700 hover:text-white hover:border-acm-purple-700 transition-colors duration-200"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-3 rounded-2xl border border-acm-purple-100 bg-white shadow-card p-7 sm:p-9"
          >
            {submitted ? (
              <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center py-10">
                <div className="h-14 w-14 rounded-full bg-acm-purple-100 text-acm-purple-700 flex items-center justify-center mb-4">
                  <Send size={22} />
                </div>
                <h3 className="font-display font-bold text-xl text-acm-navy">
                  Message sent!
                </h3>
                <p className="mt-2 text-sm text-acm-charcoal/60 max-w-sm">
                  Thanks for reaching out — our team will get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-6 btn-secondary"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-acm-charcoal/80 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-acm-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-acm-purple-400 focus:border-transparent transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-acm-charcoal/80 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-acm-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-acm-purple-400 focus:border-transparent transition-shadow"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-acm-charcoal/80 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-acm-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-acm-purple-400 focus:border-transparent transition-shadow resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
