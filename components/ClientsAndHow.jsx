import Image from "next/image";

const LOGOS = [
  { src: "/66f2ff3052e8838bb667f9c5-fairy-good-boss-black-1@2x.png", alt: "FairyGodBoss", w: 200, h: 28 },
  { src: "/66f2fecdfcb1efb6dcf9c4a1-forbes-black-p-500-1@2x.png",    alt: "Forbes",       w: 110, h: 28 },
  { src: "/672272ba3d2b8a9832e28842-msn-logo2-p-500-1@2x.png",       alt: "MSN",          w: 100, h: 32 },
  { src: "/6733a379b57ae6de727d8977-capella-logo-p-500-1@2x.png",    alt: "Capella University", w: 180, h: 32 },
  { src: "/66f2fe9b99499d9ce4fe69fa-top-resume-black-p-500-1@2x.png",alt: "TopResume",    w: 160, h: 28 },
];

export function Clients() {
  return (
    <section className="clients-section">
      <div className="wrap">
        <div className="clients-row">
          {LOGOS.map((l) => (
            <Image key={l.alt} src={l.src} alt={l.alt}
              width={l.w} height={l.h}
              style={{ height: 28, width: "auto", objectFit: "contain" }}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    num: "01",
    title: "Take Assessment",
    desc: "Answer carefully designed questions that evaluate multiple dimensions of your cognitive abilities and personality traits.",
    badge: "15 minutes",
    badgeIcon: "/Clock.svg",
  },
  {
    num: "02",
    title: "AI Analysis",
    desc: "Our advanced algorithms process your responses using validated psychometric models and machine learning.",
    badge: "Real-time processing",
    badgeIcon: "/BarChart3.svg",
  },
  {
    num: "03",
    title: "Get Results",
    desc: "Receive your comprehensive report with detailed insights, visualizations, and personalized recommendations.",
    badge: "Instant delivery",
    badgeIcon: "/Zap.svg",
  },
];

export function HowItWorks() {
  return (
    <div className="how-wrap">
      <div className="how-box">
        <div className="how-header">
          <h2>How it Works</h2>
          <p>Three steps to unlock your complete talent profile</p>
        </div>

        <div className="steps-row">
          {STEPS.map((s) => (
            <div key={s.num} className="step">
              <div className="step-num">{s.num}</div>
              <div className="step-title">{s.title}</div>
              <p className="step-desc">{s.desc}</p>
              <div className="step-badge">
                <Image src={s.badgeIcon} alt="" width={14} height={14} />
                {s.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
