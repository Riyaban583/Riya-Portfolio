import React, { useState } from "react";
import "./About.css";

const SKILLS = [
  { name: "React.js", level: "90%" },
  { name: "Next.js", level: "85%" },
  { name: "Node.js & Express.js", level: "83%" },
  { name: "DSA & Problem Solving", level: "82%" },
  { name: "MongoDB & PostgreSQL", level: "80%" },
  { name: "REST APIs & Auth", level: "75%" },
  { name: "Docker", level: "70%" },
  { name: "Cloud Fundamentals", level: "65%" },
];

const TECH_GROUPS = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Prisma", "REST APIs", "JWT Auth"],
  },
  {
    category: "Tools, Cloud & CS",
    items: ["Git & GitHub", "Docker", "Cloud", "DevOps", "DSA"],
  },
];

const FOCUS_AREAS = [
  {
    title: "End-to-End Web Architecture",
    desc: "Designing responsive interfaces, secure REST APIs, and clean database schemas across the full development lifecycle.",
  },
  {
    title: "Data Structures & Algorithms",
    desc: "Solved 500+ algorithmic challenges to write efficient, maintainable, and performance-conscious code.",
  },
  {
    title: "Cloud, DevOps & AI Integration",
    desc: "Expanding hands-on expertise in containerization, cloud deployments, and AI-powered web workflows.",
  },
];

const About = () => {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <section id="about" className="about">
      <div className="section-container about-layout">
        {/* Left: Editorial Prose */}
        <div className="about-editorial" data-aos="fade-up">
          <span className="about-kicker">ABOUT ME</span>
          <h2 className="about-heading">
            Turning ideas into clean, scalable software.
          </h2>

          <div className="about-prose">
            <p>
              I&apos;m <strong>Riya Bansal</strong>, a Computer Science &amp;
              Engineering student at{" "}
              <strong>Rajasthan Technical University (RTU), Kota</strong>. I
              enjoy turning ideas into interactive, scalable, and user-friendly
              web applications that combine clean design with efficient backend
              logic.
            </p>

            <p>
              My core expertise lies in{" "}
              <strong>
                React.js, Next.js, Node.js, Express.js, MongoDB, PostgreSQL,
                JavaScript
              </strong>
              , and <strong>REST APIs</strong>. From designing responsive
              interfaces to developing secure backend services and database
              architecture, I enjoy working across the complete development
              lifecycle.
            </p>

            <p>
              Beyond development, I continuously strengthen my{" "}
              <strong>Data Structures &amp; Algorithms</strong> skills and
              explore <strong>Cloud Computing, Docker, DevOps</strong>, and{" "}
              <strong>AI-powered applications</strong> to build production-ready
              software.
            </p>
          </div>
        </div>

        {/* Right: Interactive Segmented Panel */}
        <div className="about-panel" data-aos="fade-up" data-aos-delay="80">
          <div className="about-tabs" role="tablist" aria-label="About details">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "skills"}
              className={`about-tab ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
            >
              Core Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "stack"}
              className={`about-tab ${activeTab === "stack" ? "active" : ""}`}
              onClick={() => setActiveTab("stack")}
            >
              Tech Stack
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "focus"}
              className={`about-tab ${activeTab === "focus" ? "active" : ""}`}
              onClick={() => setActiveTab("focus")}
            >
              Focus Areas
            </button>
          </div>

          <div className="about-tab-body">
            {activeTab === "skills" && (
              <div className="skills-grid">
                {SKILLS.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-top">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}</span>
                    </div>
                    <div className="skill-track">
                      <div
                        className="skill-progress"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "stack" && (
              <div className="tech-groups">
                {TECH_GROUPS.map((group) => (
                  <div className="tech-group" key={group.category}>
                    <h4>{group.category}</h4>
                    <div className="tech-pills">
                      {group.items.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "focus" && (
              <div className="focus-list">
                {FOCUS_AREAS.map((area, idx) => (
                  <div className="focus-item" key={area.title}>
                    <span className="focus-num">0{idx + 1}</span>
                    <div>
                      <h4>{area.title}</h4>
                      <p>{area.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
