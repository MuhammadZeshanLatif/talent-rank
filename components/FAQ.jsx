"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "How is this different from other personality reports I've taken?",
    a: "Other assessments give you labels and descriptions. Your TalentRank Blueprint decodes the unconscious psychological programs controlling your behavior that you've never identified. It's the difference between reading about yourself and discovering the hidden operating system that's been running your entire life.",
  },
  {
    q: "Why should I pay for this when there are free alternatives?",
    a: "Free assessments give generic results. TalentRank uses AI-powered personalization to generate insights specific to your unique response patterns, giving you far more depth and accuracy.",
  },
  {
    q: "How personalized is this really?",
    a: "Very. Our AI engine tailors insights to your specific response patterns, not just your type — so two people with the same type get meaningfully different, personalized reports.",
  },
  {
    q: "What if I don't agree with the analysis?",
    a: "Results are based on your answers. If something feels off, you can retake the assessment. We also provide context for each dimension to help you reflect.",
  },
  {
    q: "How fast will I see results?",
    a: "Instantly. Your report is generated in real-time as soon as you submit your final answer.",
  },
  {
    q: "Will this give me concrete steps I can take, or is it more insights and explanations?",
    a: "Both. Every insight comes with actionable steps you can take immediately to start leveraging your strengths and addressing your growth areas.",
  },
  {
    q: "I'm already successful. Why do I need this?",
    a: "The most successful people are the ones who understand themselves best. TalentRank helps you find the hidden blind spots and untapped strengths that can take you even further.",
  },
  {
    q: "What if this exposes things about myself I don't want to face?",
    a: "Growth requires honest self-reflection. Our report is designed to be constructive and empowering, framing every insight as an opportunity rather than a judgment.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const toggle = (i) => setOpen(open === i ? -1 : i);

  return (
    <section className="section faq-section">
      <div className="wrap">
        <div className="faq-grid">
          {/* Left CTA */}
          <div className="faq-cta-box">
            <div className="faq-cta-badge">
              <svg viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1L9.8 6.2H15L10.6 9.3L12.4 14.5L8 11.4L3.6 14.5L5.4 9.3L1 6.2H6.2L8 1Z"
                  fill="#FDB022"
                />
              </svg>
              Limited Time Offer
            </div>
            <h2>Ready to Discover Your True Potential?</h2>
            <p>
              Join over 500,000 professionals who've unlocked their strengths with TalentRank. Get
              started now — it's free!
            </p>
            <a href="#" className="faq-cta-btn">
              Start Your Free Assessment →
            </a>
            <div className="faq-trust">
              <div className="faq-trust-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <g clip-path="url(#clip0_1_177)">
                    <path
                      d="M9.99999 18.3332C14.6024 18.3332 18.3333 14.6022 18.3333 9.99984C18.3333 5.39746 14.6024 1.6665 9.99999 1.6665C5.39762 1.6665 1.66666 5.39746 1.66666 9.99984C1.66666 14.6022 5.39762 18.3332 9.99999 18.3332Z"
                      stroke="white"
                      stroke-width="1.66667"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M10 5V10L13.3333 11.6667"
                      stroke="white"
                      stroke-width="1.66667"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_1_177">
                      <rect width="20" height="20" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                Complete in 12–15 minutes
              </div>
              <div className="faq-trust-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M16.6667 10.8335C16.6667 15.0002 13.75 17.0835 10.2833 18.2919C10.1018 18.3534 9.90462 18.3505 9.72501 18.2835C6.25001 17.0835 3.33334 15.0002 3.33334 10.8335V5.00021C3.33334 4.7792 3.42114 4.56724 3.57742 4.41096C3.7337 4.25468 3.94566 4.16688 4.16668 4.16688C5.83334 4.16688 7.91668 3.16688 9.36668 1.90021C9.54322 1.74938 9.7678 1.6665 10 1.6665C10.2322 1.6665 10.4568 1.74938 10.6333 1.90021C12.0917 3.17521 14.1667 4.16688 15.8333 4.16688C16.0544 4.16688 16.2663 4.25468 16.4226 4.41096C16.5789 4.56724 16.6667 4.7792 16.6667 5.00021V10.8335Z"
                    stroke="white"
                    stroke-width="1.66667"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                Your data is private &amp; secure
              </div>
              <div className="faq-trust-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M12.8975 10.7417L14.16 17.8467C14.1741 17.9304 14.1624 18.0163 14.1264 18.0932C14.0903 18.17 14.0317 18.2339 13.9583 18.2765C13.8849 18.3191 13.8003 18.3383 13.7157 18.3315C13.6311 18.3246 13.5506 18.2922 13.485 18.2384L10.5017 15.9992C10.3577 15.8916 10.1827 15.8335 10.0029 15.8335C9.82315 15.8335 9.64819 15.8916 9.50417 15.9992L6.51584 18.2375C6.45027 18.2912 6.36989 18.3237 6.28542 18.3305C6.20095 18.3373 6.1164 18.3182 6.04306 18.2758C5.96972 18.2333 5.91107 18.1695 5.87494 18.0928C5.83881 18.0162 5.82691 17.9303 5.84084 17.8467L7.10251 10.7417"
                    stroke="white"
                    stroke-width="1.66667"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10 11.6665C12.7614 11.6665 15 9.42793 15 6.6665C15 3.90508 12.7614 1.6665 10 1.6665C7.23858 1.6665 5 3.90508 5 6.6665C5 9.42793 7.23858 11.6665 10 11.6665Z"
                    stroke="white"
                    stroke-width="1.66667"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                Scientifically validated
              </div>
            </div>
          </div>

          {/* Right FAQs */}
          <div className="faq-right">
            <h2>Frequently Asked Questions</h2>
            <p className="faq-right-sub">Everything you need to know about TalentRank</p>
            {FAQS.map((item, i) => (
              <div
                key={i}
                className={`faq-item ${open === i ? "open" : ""}`}
                onClick={() => toggle(i)}
              >
                <div className="faq-q">
                  <span>{item.q}</span>
                  <span className="faq-icon">{open === i ? "−" : "+"}</span>
                </div>
                <div className="faq-a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
