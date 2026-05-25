import React from 'react'
import './Experiences.css'
import Experiences_Data from '../../assets/experiences_data'

const Experiences = () => {
  return (
    <div id='experiences' className='experiences'>

      {/* Background Glow */}
      <div className="experience-blur experience-blur-1"></div>
      <div className="experience-blur experience-blur-2"></div>

      {/* Title */}
      <div
        className="experiences-title"
        data-aos="fade-down"
      >
        <h1>My Experiences</h1>
        <p>Internships, Leadership & Professional Journey</p>
      </div>

      {/* Timeline Line */}
      <div className="timeline-line"></div>

      {/* Experience Cards */}
      <div className="experiences-container">

        {Experiences_Data.map((experience, index) => {
          return (

            <div
              key={index}
              className='experiences-format'
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
            >

              {/* Timeline Dot */}
              <div className="timeline-dot"></div>

              {/* Role */}
              <h3>{experience.e_no}</h3>

              {/* Tag */}
              <div className="experience-tag">
                {experience.e_name}
              </div>

              {/* Company */}
              <h2>{experience.e_company}</h2>

              {/* Description */}
              <p>{experience.e_desc}</p>

            </div>
          )
        })}

      </div>
    </div>
  )
}

export default Experiences