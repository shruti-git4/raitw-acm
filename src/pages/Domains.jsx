import PageHeader from "../components/PageHeader";
import DomainCard from "../components/DomainCard";
import { domains } from "../data/domains";

export default function Domains() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Our Domains"
        description="Every member finds their place across four domains — each building a different set of skills through hands-on, collaborative work."
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="container-page">
          <div className="grid sm:grid-cols-2 gap-6">
            {domains.map((domain, i) => (
              <DomainCard key={domain.id} domain={domain} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
