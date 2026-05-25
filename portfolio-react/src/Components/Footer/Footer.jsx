import React from "react";
import "./Footer.css";

import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Footer = () => {
  return (

    <div className="footer">

      {/* Background Glow */}

      <div className="footer-blur footer-blur-1"></div>
      <div className="footer-blur footer-blur-2"></div>

      {/* TOP */}

      <div className="footer-top">

        {/* LEFT */}

        <div
          className="footer-left"
          data-aos="fade-right"
        >

          <h2 className="footer-name">
            Riya Bansal
          </h2>

          <p>
            Full-Stack Developer (MERN)
            <br />
            B.Tech Computer Science & Engineering
            <br />
            Rajasthan Technical University, Kota
          </p>

          {/* Social Links */}

          <div className="footer-socials">

            {/* GitHub */}

            <a
              href="https://github.com/Riyaban583"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            {/* LinkedIn */}

            <a
              href="https://linkedin.com/in/riyabansal405"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            {/* LeetCode */}

            <a
              href="https://leetcode.com/u/Riyabnsl123/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode
            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div
          className="footer-right"
          data-aos="fade-left"
        >

          {/* Email */}

          <div className="footer-item">

            <img
              src={mail_icon}
              alt="email"
            />

            <a
              href="mailto:riyabnsl2004@gmail.com"
              className="footer-link"
            >
              riyabnsl2004@gmail.com
            </a>

          </div>

          {/* Phone */}

          <div className="footer-item">

            <img
              src={call_icon}
              alt="phone"
            />

            <a
              href="tel:+919587359405"
              className="footer-link"
            >
              +91 9587359405
            </a>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        © 2025 Riya Bansal | MERN Stack Developer |
        Rajasthan Technical University, Kota.
        All Rights Reserved.

      </div>

    </div>
  );
};

export default Footer;