import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-logo">
              <Image src="/talentrank-logo-1@2x.png" alt="TalentRank" width={140} height={28}
                style={{ height: 26, width: "auto", filter: "brightness(0) invert(1)" }} />
            </div>
            <p className="footer-tagline">
              Unlock your potential with scientifically-backed personality and cognitive assessments.
            </p>
          </div>

          {/* Personality Types */}
          <div>
            <div className="footer-col-title">Personality Types</div>
            <div className="footer-links">
              <a href="#">The Analysts</a>
              <a href="#">The Diplomats</a>
              <a href="#">The Sentinels</a>
              <a href="#">The Explorers</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="footer-col-title">Links</div>
            <div className="footer-links">
              <a href="#">Best Personality Tests</a>
              <a href="#">Support &amp; FAQ</a>
              <a href="#">For Teams</a>
              <a href="#">For Sales</a>
              <a href="#">For Hiring</a>
              <a href="#">Personality AI</a>
              <a href="#">Pricing</a>
              <a href="#">Request Demo</a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <div className="footer-col-title">Resources</div>
            <div className="footer-links">
              <a href="#">About Us</a>
              <a href="#">Premium Users</a>
              <a href="#">Careers</a>
              <a href="#">Articles</a>
              <a href="#">Testimonials</a>
              <a href="#">Knowledge Base</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 Talent Rank
            <span className="footer-copy-dot">•</span>
            <a href="#">Privacy Policy</a>
            <span className="footer-copy-dot">•</span>
            <a href="#">Terms &amp; Conditions</a>
          </div>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Pinterest">P</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
