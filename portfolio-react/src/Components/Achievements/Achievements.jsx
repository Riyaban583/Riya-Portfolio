import React from "react";
import "./Achievements.css";
import Achievements_Data from "../../assets/achievements_data";

const Achievements = () => {
  const hackathons = Achievements_Data.slice(3);
  const milestones = Achievements_Data.slice(0, 3);

  return (
    <section id="achievements" className="achievements">
      <div className="section-container">
        <div className="ach-header" data-aos="fade-up">
          <div>
            <span className="ach-kicker">RECOGNITION &amp; GROWTH</span>
            <h2 className="ach-heading">Hackathons &amp; Milestones</h2>
          </div>
          <p className="ach-subtitle">
            National hackathon finishes alongside foundational software
            engineering internships.
          </p>
        </div>

        {/* Highlighted Hackathons */}
        <div className="ach-group">
          <div className="ach-group-label">
            <span>Hackathons &amp; Competitions</span>
          </div>

          <div className="ach-spotlight-grid">
            {hackathons.map((item, index) => (
              <article
                key={item.s_no}
                className="ach-spotlight-card"
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                <div className="ach-card-top">
                  <span className="ach-badge-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                  </span>
                  <span className="ach-num">{item.s_no}</span>
                </div>
                <h3>{item.s_name}</h3>
                <p>{item.s_desc}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Internship Milestones */}
        <div className="ach-group">
          <div className="ach-group-label">
            <span>Internship Highlights</span>
          </div>

          <div className="ach-strip-grid">
            {milestones.map((item, index) => (
              <article
                key={item.s_no}
                className="ach-strip-card"
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                <span className="ach-strip-num">{item.s_no}</span>
                <h3>{item.s_name}</h3>
                <p>{item.s_desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
