import Image from "next/image";

const POINTS = [
  {
    icon: "/svg.svg",
    title: "Big Five Personality Traits",
    desc: "Built on the most widely accepted scientific model of personality, measuring openness, conscientiousness, extraversion, agreeableness, and neuroticism.",
  },
  {
    icon: "/svg1.svg",
    title: "ICAR Intelligence Assessment",
    desc: "Incorporates validated cognitive ability measures to understand your problem-solving style and intellectual strengths across different domains.",
  },
  {
    icon: "/svg2.svg",
    title: "AI-Powered Personalization",
    desc: "Our trained language model analyzes your responses to generate uniquely tailored results for different life situations and contexts.",
  },
];

export default function ScientificallyValidated() {
  return (
    <section className="section scientifically-validated-section">
      <div className="wrap">
        <div className="sci-inner">
          <div className="sci-left">
            <h2>Scientifically Validated</h2>
            <p>
              Our quiz combines cutting-edge psychological research with advanced AI technology to
              deliver truly personalized insights.
            </p>
            <div className="sci-points">
              {POINTS.map((pt) => (
                <div key={pt.title} className="sci-point">
                  <div className="sci-point-icon">
                    <Image src={pt.icon} alt="" width={18} height={18} />
                  </div>
                  <div>
                    <div className="sci-point-title">{pt.title}</div>
                    <div className="sci-point-desc">{pt.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="sci-right">
            <Image
              src="/A4006735241d744e58da6e0d1085fa95aC-1@2x.png"
              alt="Brain visualization"
              width={600}
              height={520}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
