import React, { useState, useEffect } from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.jpeg";

const Hero = () => {

  const [showIcons, setShowIcons] = useState(false);

  // Scroll Down
  const scrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  // Scroll To Top
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true);
      } else {
        setShowTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div id="home" className="hero">

      {/* Background Glow */}
      <div className="hero-blur hero-blur-1"></div>
      <div className="hero-blur hero-blur-2"></div>

      {/* Profile Image */}
      <img
        src={profile_img}
        alt="Riya Bansal"
        className="hero-img"
      />

      {/* Heading */}
      <h1>
        Hi, I'm <br />
        <span>Riya Bansal</span>
        <br />
        <span className="role">
          Full-Stack Developer (MERN)
        </span>
      </h1>

      {/* Paragraph */}
      <p>
  Passionate <span className="highlight">Full-Stack Developer</span> with
  hands-on experience in building responsive, scalable, and user-centric web
  applications. Skilled in <span className="highlight">React.js, Next.js, Node.js, Express.js</span>,
  <span className="highlight"> MongoDB & PostgreSQL</span>,
  <span className="highlight"> JavaScript, Tailwind CSS, Prisma</span>,
  <span className="highlight"> Git, REST APIs & DSA</span>. Currently expanding
  my expertise in <span className="highlight">Cloud, DevOps & AI</span> to build
  modern, production-ready solutions.
</p>

      {/* Stats */}
      <div className="hero-stats">

        <div className="hero-stat-card">
          <h2>10+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="hero-stat-card">
          <h2>400+</h2>
          <p>DSA Problems Solved</p>
        </div>

        <div className="hero-stat-card">
          <h2>MERN</h2>
          <p>Stack Developer</p>
        </div>

      </div>

      {/* Buttons */}
      <div className="hero-action">

        <div
          className="hero-connect"
          onClick={() => setShowIcons(!showIcons)}
        >
          Contact With Me
        </div>

        <a
  href="/Riya_Bansal_Resume.pdf"
  download="Riya_Bansal_Resume.pdf"
  className="hero-resume"
>
  Download Resume
</a>

      </div>

      {/* Social Icons */}
      {showIcons && (
        <div className="contact-icons">

          <a
            href="https://linkedin.com/in/riyabansal405"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/linkedin.webp" alt="LinkedIn" />
          </a>

          <a
            href="https://github.com/Riyaban583"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/Github.webp" alt="GitHub" />
          </a>

          <a
            href="https://leetcode.com/u/Riyabnsl123/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/Leetcode.png" alt="LeetCode" />
          </a>

        </div>
      )}

      {/* Scroll Down */}
      <div className="scroll-down" onClick={scrollDown}>
        ↓
      </div>

      {/* Scroll Top */}
      {showTop && (
        <div className="scroll-top" onClick={scrollTop}>
         ↑
        </div>
      )}

    </div>
  );
};

export default Hero;