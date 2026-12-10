import React, { useState, useEffect } from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.jpeg";

const ROLES = [
  "Full-Stack Developer (MERN)",
  "Next.js & Backend Engineer",
  "DSA & Cloud Enthusiast",
];

const STACK_GROUPS = [
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Backend & DB",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Prisma"],
  },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@Riyaban583 · Projects & Code",
    href: "https://github.com/Riyaban583",
    icon: "/Github.webp",
  },
  {
    name: "LinkedIn",
    handle: "in/riyabansal405 · Profile",
    href: "https://linkedin.com/in/riyabansal405",
    icon: "/linkedin.webp",
  },
  {
    name: "LeetCode",
    handle: "500+ Problems · DSA",
    href: "https://leetcode.com/u/Riyabnsl123/",
    icon: "/Leetcode.png",
  },
];

const Hero = () => {
  const [showTop, setShowTop] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 360);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("riyabnsl2004@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:riyabnsl2004@gmail.com";
    }
  };

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-sky-wash" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="section-container hero-wrapper">
        {/* Top Editorial Intro */}
        <div className="hero-intro">
          <div className="hero-badge">
            <span className="status-dot" />
            <span>Open to Full-Stack &amp; SDE Opportunities</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">
              Hi, I&apos;m <span className="hero-name">Riya Bansal</span>
            </span>
            <span className="hero-role-rotator" key={roleIndex}>
              {ROLES[roleIndex]}
            </span>
          </h1>

          <p className="hero-description">
            Passionate <strong>Full-Stack Developer (MERN)</strong> building
            responsive, scalable, and user-centric web applications with{" "}
            <strong>React.js, Next.js, Node.js, MongoDB &amp; PostgreSQL</strong>.
            Strong foundation in <strong>DSA &amp; REST APIs</strong>, while
            expanding into <strong>Cloud, DevOps &amp; AI</strong>.
          </p>

          <div className="hero-action">
            <a href="#contact" className="hero-btn-primary">
              <span>Contact With Me</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>

            <a
              href="/Riya_Bansal_Resume.pdf"
              download="Riya_Bansal_Resume.pdf"
              className="hero-btn-secondary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Balanced 3-Column Bento Grid */}
        <div className="hero-bento">
          {/* Column 1: Portrait Card */}
          <div className="bento-card bento-portrait">
            <div className="bento-photo-wrap">
              <img src={profile_img} alt="Riya Bansal" className="hero-img" />
            </div>
            <div className="bento-portrait-meta">
              <div>
                <p className="bento-name">Riya Bansal</p>
                <span className="bento-edu">B.Tech CSE · RTU, Kota</span>
              </div>
              <span className="bento-pill">MERN</span>
            </div>
          </div>

          {/* Column 2: Metrics + Categorized Stack */}
          <div className="bento-middle">
            <div className="bento-card bento-metrics">
              <div className="bento-metric">
                <h2>10+</h2>
                <p>Projects Completed</p>
              </div>
              <div className="bento-metric-divider" aria-hidden="true" />
              <div className="bento-metric">
                <h2>500+</h2>
                <p>DSA Problems Solved</p>
              </div>
            </div>

            <div className="bento-card bento-stack">
              <div className="bento-label-row">
                <span className="bento-kicker">PRIMARY STACK</span>
                <span className="bento-kicker-muted">Production Ready</span>
              </div>

              <div className="bento-stack-groups">
                {STACK_GROUPS.map((group) => (
                  <div key={group.label} className="bento-stack-group">
                    <span className="bento-group-label">{group.label}</span>
                    <div className="bento-stack-tags">
                      {group.items.map((item) => (
                        <span key={item} className="bento-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bento-focus-bar">
                <span className="focus-dot" />
                <span>Currently exploring Cloud, Docker &amp; AI</span>
              </div>
            </div>
          </div>

          {/* Column 3: Dynamic Live Connect Card */}
          <div className="bento-card bento-connect">
            <div className="bento-connect-head">
              <div className="bento-label-row">
                <span className="bento-kicker">LIVE CONNECT</span>
                <span className="bento-live-pill">
                  <span className="live-pulse" />
                  IST {istTime || "Active"}
                </span>
              </div>
              <h3>Let&apos;s connect &amp; collaborate</h3>
              <p className="bento-connect-copy">
                Available for internships, SDE roles &amp; full-stack builds.
              </p>
            </div>

            <button
              type="button"
              className={`bento-copy-email ${copied ? "copied" : ""}`}
              onClick={handleCopyEmail}
            >
              <div className="copy-email-left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>riyabnsl2004@gmail.com</span>
              </div>
              <span className="copy-badge">{copied ? "Copied!" : "Copy"}</span>
            </button>

            <div className="bento-social-list">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-social-link"
                >
                  <span className="bento-social-left">
                    <img src={item.icon} alt={item.name} />
                    <span className="bento-social-text">
                      <strong>{item.name}</strong>
                      <small>{item.handle}</small>
                    </span>
                  </span>
                  <svg className="social-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll To Top */}
      {showTop && (
        <button
          type="button"
          className="scroll-top"
          onClick={scrollTop}
          aria-label="Scroll back to top"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      )}
    </section>
  );
};

export default Hero;
