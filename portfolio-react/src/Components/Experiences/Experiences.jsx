import React from 'react'
import './Experiences.css'
import Experiences_Data from '../../assets/experiences_data'

const Experiences = () => {
  return (
    <section id="experiences" className="experiences">
      <div className="section-container exp-layout">
        {/* Sticky Left Column */}
        <div className="exp-sidebar" data-aos="fade-up">
          <span className="exp-kicker">EXPERIENCE</span>
          <h2 className="exp-heading">Internships &amp; Campus Leadership</h2>
          <p className="exp-summary">
            Hands-on engineering across full-stack web apps, payment gateway
            integrations, financial document parsing, and leading technical
            operations.
          </p>

          <a
            href="/Riya_Bansal_Resume.pdf"
            download="Riya_Bansal_Resume.pdf"
            className="exp-resume-link"
          >
            <span>Download Full Resume</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>

        {/* Right Editorial List */}
        <div className="exp-list">
          {Experiences_Data.map((experience, index) => {
            const [company, duration] = experience.e_company
              .split('|')
              .map((part) => part.trim())

            return (
              <article
                key={experience.e_no || index}
                className="exp-row"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <div className="exp-row-meta">
                  <span className="exp-index">{experience.e_no}</span>
                  {duration && (
                    <span className="exp-duration">{duration}</span>
                  )}
                </div>

                <div className="exp-row-body">
                  <h3>{experience.e_name}</h3>
                  <p className="exp-company">{company}</p>
                  <p className="exp-desc">{experience.e_desc}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experiences
