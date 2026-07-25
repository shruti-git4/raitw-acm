import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ImpactStats from "../components/ImpactStats";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To support and celebrate women in computing at RAIT by providing access to technical skill-building, mentorship, and a strong professional community.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "A future where every woman in tech at RAIT graduates with the confidence, network, and experience to lead in the industry of her choice.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Inclusivity, curiosity, and collaboration — we believe technology is built better when diverse voices are part of every room.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Who We Are"
        description="RAIT ACM-W is the student chapter of ACM-W (Association for Computing Machinery — Women), dedicated to supporting, celebrating, and advancing women in computing."
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-heading-eyebrow">Our Story</span>
            <h2 className="mt-4 font-display font-bold text-3xl text-acm-navy">
              A chapter built on community
            </h2>
            <div className="mt-5 space-y-4 text-acm-charcoal/70 leading-relaxed">
              <p>
                RAIT ACM-W was founded to create a dedicated space where women
                in computer engineering and technology could learn, build, and
                grow together — supported by faculty mentorship and peer
                collaboration.
              </p>
              <p>
                Since then, our chapter has run workshops on emerging
                technologies, hosted hackathons that produced award-winning
                projects, and connected students with industry professionals
                through talks and panel discussions.
              </p>
              <p>
                We remain committed to being an approachable, welcoming
                community — one where students of every skill level can find
                their footing in tech.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl overflow-hidden shadow-card-hover border border-acm-purple-100"
          >
            <img
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200&auto=format&fit=crop"
              alt="ACM-W members in a group discussion"
              className="w-full h-[380px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-acm-purple-50/40">
        <div className="container-page">
          <div className="grid sm:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl bg-white border border-acm-purple-100 p-7 shadow-card hover:shadow-card-hover transition-shadow duration-300"
                >
                  <div className="h-11 w-11 rounded-xl bg-acm-purple-100 text-acm-purple-700 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-acm-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-acm-charcoal/65 leading-relaxed">
                    {pillar.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ImpactStats />
    </>
  );
}
