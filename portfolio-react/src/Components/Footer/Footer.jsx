import React from "react";
import "./Footer.css";

import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import location_icon from "../../assets/location_icon.svg";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      {/* Background Glow */}
      <div className="footer-blur footer-blur-1"></div>
      <div className="footer-blur footer-blur-2"></div>

      <div className="footer-top">

        {/* Left Section */}
        <div
          className="footer-left"
          data-aos="fade-right"
        >
          <span className="footer-badge">LET'S CONNECT</span>

          <h2 className="footer-name">
            Riya Bansal
          </h2>

          <p>
            Full-Stack Developer passionate about building modern,
            scalable, and user-focused web applications. I enjoy solving
            real-world problems through clean code, innovative ideas,
            and continuous learning.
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
        <div
          className="footer-center"
          data-aos="fade-up"
        >
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experiences">Experience</a>
          <a href="#portfolio">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Right Section */}
        <div
          className="footer-right"
          data-aos="fade-left"
        >
          <h3>Get In Touch</h3>

        <div className="footer-item">

  <img
    src={mail_icon}
    alt="email"
  />

  <div className="footer-content">

    <span className="footer-heading">
      EMAIL
    </span>

    <a
      href="mailto:riyabnsl2004@gmail.com"
      className="footer-link"
    >
      riyabnsl2004@gmail.com
    </a>

  </div>

</div>

        <div className="footer-item">

  <img
    src={call_icon}
    alt="phone"
  />

  <div className="footer-content">

    <span className="footer-heading">
      PHONE
    </span>

    <a
      href="tel:+919587359405"
      className="footer-link"
    >
      +91 9587359405
    </a>

  </div>

</div>

         <div className="footer-item">

  <img
    src={location_icon}
    alt="location"
  />

  <div className="footer-content">

    <span className="footer-heading">
      LOCATION
    </span>

    <a
      href="https://maps.google.com/?q=Kota,Rajasthan,India"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-link"
    >
      Kota, Rajasthan, India
    </a>

  </div>

</div>
        </div>

      </div>

      <div className="footer-line"></div>

      <div className="footer-bottom">

        <p>
          © {year} <strong>Riya Bansal</strong>. Rajasthan Technical University, Kota. 
        </p>

        <p>
          Computer Science & Engineering Student. 
        </p>

      </div>

    </footer>
  );
};

export default Footer;