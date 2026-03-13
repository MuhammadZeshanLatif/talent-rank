import Image from "next/image";

const LEFT_TYPES = [
  {
    title: "The Analyst",
    subtitle: "Strategic & Logical",
    desc: "Rational thinkers who excel at strategic planning and problem-solving.",
    pct: "23% of population",
    icon: "/personality-type-icon.svg",
  },
  {
    title: "The Diplomat",
    subtitle: "Empathetic & Collaborative",
    desc: "People-focused individuals who thrive in team environments and value harmony.",
    pct: "31% of population",
    icon: "/personality-type-diplomat.svg",
  },
];

const RIGHT_TYPES = [
  {
    title: "The Sentinel",
    subtitle: "Practical & Reliable",
    desc: "Detail-oriented professionals who bring stability and structure to organizations.",
    pct: "28% of population",
    icon: "/personality-type-sentinel.svg",
  },
  {
    title: "The Explorer",
    subtitle: "Innovative & Adaptable",
    desc: "Dynamic thinkers who embrace change and drive innovation forward.",
    pct: "18% of population",
    icon: "/personality-type-icon.svg",
  },
];

function TypeCard({ type }) {
  return (
    <div className="type-card">
      <div className="type-title">{type.title}</div>
      <div className="type-subtitle">{type.subtitle}</div>
      <p className="type-desc">{type.desc}</p>
      <div className="type-footer">
        <span className="type-pct">{type.pct}</span>
        <div className="type-icon">
          <Image src={type.icon} alt="" width={56} height={56} />
        </div>
      </div>
    </div>
  );
}

export default function PersonalityTypes() {
  return (
    <section className="section personality-section" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="personality-inner">
          {/* Left text */}
          <div className="personality-left">
            <h2>Which Personality Type Are You?</h2>
            <p>Our assessment identifies your unique personality profile from four core archetypes, each with distinct strengths and characteristics.</p>
            <p className="ready-text">Ready to discover your type?</p>
            <a href="#" className="explore-link">
              Explore All Personality Types
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>

          {/* Right staggered 2-col grid */}
          <div className="types-grid personality-right-grid">
            <div className="types-col">
              {LEFT_TYPES.map(t => <TypeCard key={t.title} type={t} />)}
            </div>
            <div className="types-col types-col-right">
              {RIGHT_TYPES.map(t => <TypeCard key={t.title} type={t} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
