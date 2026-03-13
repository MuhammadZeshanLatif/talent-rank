"use client";

import Image from "next/image";
import { useState, useMemo } from "react";

const TESTIMONIALS = [
  {
    heading: '"Thank You"',
    body: "I think you've helped me clarify what is standing in my way and identified a path I can use to move forward. Thank you.",
    name: "Sophia Moore",
    role: "Marketing Manager",
    avatar: "/Avatar-Sophie-Moore-Circle-Small@2x.png",
  },
  {
    heading: '"Lorem ipsum dolor sit amet"',
    body: "I just read through the entire thing, and this made me realize how interconnected my problems are.",
    name: "Adam Smith",
    role: "Software Engineer",
    avatar: "/Group-38227@2x.png",
  },
  {
    heading: '"Talent Rank is the best"',
    body: "My psychological loops are something I would have never even realized were there without this.",
    name: "Mike Warren",
    role: "iOS Developer",
    avatar: "/Group-38145@2x.png",
  },
  {
    heading: '"Highly recommend"',
    body: "The insights were spot on. It helped me understand my strengths and areas to grow in a way no other assessment has.",
    name: "Sarah Chen",
    role: "Product Lead",
    avatar: "/Avatar-Sophie-Moore-Circle-Small@2x.png",
  },
  {
    heading: '"Game changer"',
    body: "Clear, actionable, and surprisingly accurate. My team has started using this for onboarding.",
    name: "James Wilson",
    role: "HR Director",
    avatar: "/Group-38227@2x.png",
  },
  {
    heading: '"Worth every minute"',
    body: "Took the assessment and got my report the same day. The personality breakdown was incredibly detailed.",
    name: "Emma Davis",
    role: "UX Designer",
    avatar: "/Group-38145@2x.png",
  },
];

const CARDS_PER_SLIDE = 3;

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = useMemo(() => {
    const list = [];
    for (let i = 0; i < TESTIMONIALS.length; i += CARDS_PER_SLIDE) {
      list.push(TESTIMONIALS.slice(i, i + CARDS_PER_SLIDE));
    }
    return list;
  }, []);

  const totalSlides = slides.length;
  const canPrev = currentSlide > 0;
  const canNext = currentSlide < totalSlides - 1;

  return (
    <section className="section section-gray section-testimonials">
      <div className="wrap">
        <div className="section-header-row">
          <div>
            <h2>Testimonials</h2>
            <p>What our customers say about us</p>
          </div>
          <a href="#" className="view-all">View All →</a>
        </div>

        <div className="testi-carousel-wrap">
          <div
            className="testi-carousel"
            role="region"
            aria-label="Testimonials carousel"
          >
            <div
              className="testi-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((slideCards, slideIndex) => (
                <div key={slideIndex} className="testi-slide">
                  {slideCards.map((t) => (
                    <div key={t.name} className="testi-card">
                      <div className="testi-heading">{t.heading}</div>
                      <p className="testi-body">{t.body}</p>
                      <div className="testi-author">
                        <Image
                          className="testi-avatar"
                          src={t.avatar}
                          alt={t.name}
                          width={44}
                          height={44}
                          style={{ borderRadius: "50%", objectFit: "cover" }}
                        />
                        <div>
                          <div className="testi-name">{t.name}</div>
                          <div className="testi-role">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="testi-carousel-nav">
            <button
              type="button"
              className="testi-nav-btn testi-nav-prev"
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              disabled={!canPrev}
              aria-label="Previous testimonials"
            >
              <Image
                src="/carousel-arrow.svg"
                alt=""
                width={56}
                height={56}
                className="testi-arrow-svg testi-arrow-prev"
              />
            </button>
            <button
              type="button"
              className="testi-nav-btn testi-nav-next"
              onClick={() => setCurrentSlide((s) => Math.min(totalSlides - 1, s + 1))}
              disabled={!canNext}
              aria-label="Next testimonials"
            >
              <Image
                src="/carousel-arrow.svg"
                alt=""
                width={56}
                height={56}
                className="testi-arrow-svg"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
