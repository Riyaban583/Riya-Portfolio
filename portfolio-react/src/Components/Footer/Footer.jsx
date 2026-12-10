import React from "react";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-container footer-inner">
        <div className="footer-top">
          {/* Left Section */}
          <div className="footer-left">
            <span className="footer-badge">LET&apos;S CONNECT</span>

            <h2 className="footer-name">
              Riya Bansal<span>.</span>
            </h2>

            <p>
              Full-Stack Developer passionate about building modern, scalable,
              and user-focused web applications. I enjoy solving real-world
              problems through clean code, innovative ideas, and continuous
              learning.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Riyaban583"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/riyabansal405"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://leetcode.com/u/Riyabnsl123/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode
              </a>
            </div>
          </div>

          {/* Middle Section */}
          <div className="footer-center">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#experiences">Experience</a>
            <a href="#achievements">Achievements</a>
            <a href="#work">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Right Section */}
          <div className="footer-right">
            <h3>Get In Touch</h3>

            <a
              href="mailto:riyabnsl2004@gmail.com"
              className="footer-item"
            >
              <span className="footer-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div className="footer-content">
                <span className="footer-heading">EMAIL</span>
                <span className="footer-link">riyabnsl2004@gmail.com</span>
              </div>
            </a>

            <a href="tel:+919587359405" className="footer-item">
              <span className="footer-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div className="footer-content">
                <span className="footer-heading">PHONE</span>
                <span className="footer-link">+91 9587359405</span>
              </div>
            </a>

            <a
              href="https://maps.google.com/?q=Kota,Rajasthan,India"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-item"
            >
              <span className="footer-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="footer-content">
                <span className="footer-heading">LOCATION</span>
                <span className="footer-link">Kota, Rajasthan, India</span>
              </div>
            </a>
          </div>
        </div>

        <div className="footer-line" />

        <div className="footer-bottom">
          <p>
            &copy; {year} <strong>Riya Bansal</strong>. Rajasthan Technical
            University, Kota.
          </p>
          <p>Computer Science &amp; Engineering Student.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
