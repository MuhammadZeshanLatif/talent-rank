import Image from "next/image";

const ARTICLES = [
  {
    img: "/Main-Section2@2x.png",
    title: 'The "State of the Industry" Report',
    desc: "Compile a list of the most in-demand skills, salary trends, or remote work statistics for the current year.",
    date: "February 27, 2026",
  },
  {
    img: "/Main-Section@2x.png",
    title: "How To Sourcing Guides",
    desc: 'Create a tactical guide such as "10 Sourcing Hacks to Find Passive Candidates on Reddit" or "How to Use Boolean Search for Technical Recruiting."',
    date: "February 27, 2026",
  },
  {
    img: "/Main-Section1@2x.png",
    title: "Employee Spotlight Stories",
    desc: 'Interviews with your top performers or a "behind-the-scenes" look at your company culture.',
    date: "February 27, 2026",
  },
];

export default function Articles() {
  return (
    <section className="section articles-section sec-help">
      <div className="wrap">
        <div className="section-header-row">
          <div>
            <h2>Latest Article</h2>
            <p>Everything you need to know about TalentRank</p>
          </div>
          <a href="#" className="view-all" style={{ color: "var(--purple)" }}>
            Explore All Articles →
          </a>
        </div>

        <div className="articles-grid">
          {ARTICLES.map((a) => (
            <div key={a.title} className="article-card">
              <div className="article-thumb">
                <Image
                  src={a.img}
                  alt={a.title}
                  width={400}
                  height={220}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
              <div className="article-meta">
                <div className="article-author">
                  <Image
                    src="/Image-attachment-full1@2x.png"
                    alt="Kevin"
                    width={30}
                    height={30}
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                  />
                  By <strong>Kevin</strong>
                </div>
                <time className="article-date">{a.date}</time>
              </div>
              <h3 className="article-title">{a.title}</h3>
              <p className="article-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
