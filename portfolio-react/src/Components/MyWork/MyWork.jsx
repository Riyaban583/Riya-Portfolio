import React, { useState } from "react";
import "./MyWork.css";
import mywork_data from "../../assets/mywork_data";

const FILTERS = ["All", "Full-Stack", "AI", "Frontend / 3D"];

const matchesFilter = (work, filter) => {
  if (filter === "All") return true;
  if (filter === "AI") return work.w_tech.includes("AI APIs");
  if (filter === "Frontend / 3D") return work.w_tech.includes("Three.js");
  if (filter === "Full-Stack") return work.w_tech.includes("Node.js");
  return true;
};

const MyWork = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = mywork_data.filter((work) =>
    matchesFilter(work, activeFilter)
  );

  return (
    <section id="work" className="myworks">
      <div className="section-container">
        <div className="myworks-top" data-aos="fade-up">
          <div>
            <span className="work-kicker">SELECTED WORK</span>
            <h2 className="work-heading">Projects &amp; Case Studies</h2>
            <p className="work-subtitle">
              Production-oriented full-stack applications, AI utilities, and
              interactive frontend builds.
            </p>
          </div>

          <div className="work-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`work-filter-btn ${activeFilter === filter ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="myworks-container">
          {filteredProjects.map((work, index) => (
            <article
              key={work.w_title}
              className="myworks-format"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="mywork-img-wrapper">
                <img
                  src={work.w_img}
                  alt={work.w_title}
                  className="mywork-img"
                  loading="lazy"
                />
                <span className="mywork-index">0{index + 1}</span>
              </div>

              <div className="mywork-content">
                <h3>{work.w_title}</h3>
                <p>{work.w_desc}</p>

                <div className="tech-stack">
                  {work.w_tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a
                    href={work.w_github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-btn"
                  >
                    <span>View Source on GitHub</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyWork;
