import React from 'react'
import './About.css'

const About = () => {
  return (
    <div id='about' className='about'>

      {/* Background Glow */}
      <div className="about-blur about-blur-1"></div>
      <div className="about-blur about-blur-2"></div>

      {/* Title */}
      <div
        className="about-title"
        data-aos="fade-down"
      >
        <h1>About Me</h1>
        <p>Passionate MERN Stack Developer & Problem Solver</p>
      </div>

      {/* Main Section */}
      <div className="about-sections">

        <div className="about-right">

          {/* About Content */}
          <div
            className="about-para"
            data-aos="fade-up"
          >

            <p>
              I am <strong>Riya Bansal</strong>, a passionate and dedicated
              <strong> MERN Stack Developer</strong> currently pursuing my
              <strong> Computer Science & Engineering</strong> degree from
              <strong> Rajasthan Technical University, Kota</strong>.
            </p>

            <p>
              I specialize in building modern, responsive, and scalable
              full-stack web applications using
              <strong> React.js, Node.js, Express.js, MongoDB, and MySQL</strong>.
              I enjoy creating attractive user interfaces and developing
              powerful backend systems.
            </p>

            <p>
              Alongside web development, I continuously strengthen my
              <strong> Data Structures & Algorithms</strong> skills to improve
              problem-solving abilities and write optimized code. I love
              exploring new technologies, collaborating with teams, and
              building impactful real-world projects.
            </p>

          </div>

          {/* Skills */}
          <div className="about-skills">

            {/* React */}
            <div
              className="about-skill"
              data-aos="zoom-in"
            >
              <div className="skill-info">
                <p>React.js</p>
                <span>85%</span>
              </div>

              <div className="skill-bar">
                <div className="skill-fill react"></div>
              </div>
            </div>

            {/* Node */}
            <div
              className="about-skill"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <div className="skill-info">
                <p>Node.js & Express.js</p>
                <span>80%</span>
              </div>

              <div className="skill-bar">
                <div className="skill-fill node"></div>
              </div>
            </div>

            {/* Mongo */}
            <div
              className="about-skill"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="skill-info">
                <p>MongoDB & MySQL</p>
                <span>75%</span>
              </div>

              <div className="skill-bar">
                <div className="skill-fill mongo"></div>
              </div>
            </div>

            {/* DSA */}
            <div
              className="about-skill"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <div className="skill-info">
                <p>DSA</p>
                <span>70%</span>
              </div>

              <div className="skill-bar">
                <div className="skill-fill dsa"></div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default About