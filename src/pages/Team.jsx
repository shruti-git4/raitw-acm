import PageHeader from "../components/PageHeader";
import TeamCard from "../components/TeamCard";
import { team, teamTiers } from "../data/team";

export default function Team() {
  return (
    <>
      <PageHeader
        eyebrow="The People"
        title="Meet Our Team"
        description="A student-led team driving the mission forward — supported by dedicated faculty mentorship."
      />

      {teamTiers.map((tier) => {
        const members = team.filter((m) => m.tier === tier.id);
        if (members.length === 0) return null;
        return (
          <section
            key={tier.id}
            className={`py-16 lg:py-20 ${tier.id === "domain" ? "bg-acm-purple-50/40" : "bg-white"}`}
          >
            <div className="container-page">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-acm-navy mb-8">
                {tier.label}
              </h2>
              <div
                className={`grid gap-6 ${
                  members.length === 1
                    ? "sm:grid-cols-1 max-w-xs"
                    : "sm:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {members.map((member, i) => (
                  <TeamCard key={member.id} member={member} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
