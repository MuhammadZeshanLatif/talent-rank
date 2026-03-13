import Image from "next/image";

const FEATURES = [
  {
    icon: "/div11.svg",
    title: "Axis Strengths",
    desc: "Identify your top competency areas across multiple professional dimensions. Know exactly where you excel and how to leverage your natural abilities.",
    featured: false,
  },
  {
    icon: "/feature-cognitive.svg",
    title: "Cognitive Estimate",
    desc: "Get a comprehensive analysis of your cognitive abilities and problem-solving approaches.",
    featured: true,
  },
  {
    icon: "/div5.svg",
    title: "Personality Type",
    desc: "Discover your unique personality profile using a scientifically validated framework. Understand your cognitive functions, behavioral patterns, and natural preferences.",
    featured: false,
  },
  {
    icon: "/feature-report.svg",
    title: "Personalized Report",
    desc: "Everything compiled into a detailed, easy-to-understand report with actionable insights just for you.",
    featured: false,
  },
  {
    icon: "/div13.svg",
    title: "Career Guidance",
    desc: "Explore careers that align with your personality and maximize your natural talents.",
    featured: false,
  },
  {
    icon: "/div6.svg",
    title: "Growth Roadmap",
    desc: "Get personalized recommendations for personal and professional development.",
    featured: false,
  },
];

export default function ReportFeatures() {
  return (
    <section className="section section-gray">
      <div className="wrap">
        <div className="features-header">
          <h2>Everything You Need to Know About Yourself</h2>
          <p>
            Our comprehensive assessment goes beyond basic personality tests to give you actionable
            insights you can use immediately
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`feature-card ${f.featured ? "featured" : ""}`}
            >
              <div className="f-content">
                <div className="f-title">{f.title}</div>
                <div className="f-desc">{f.desc}</div>
              </div>
              <div className="f-footer">
                <div className="f-icon-wrap">
                  <Image src={f.icon} alt="" width={28} height={28} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
