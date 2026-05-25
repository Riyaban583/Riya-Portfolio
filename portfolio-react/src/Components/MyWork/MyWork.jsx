import React from "react";
import "./MyWork.css";
import mywork_data from "../../assets/mywork_data";

const MyWork = () => {
  return (
    <div id="work" className="myworks">

      {/* Background Glow */}
      <div className="work-blur work-blur-1"></div>
      <div className="work-blur work-blur-2"></div>

      {/* Title */}
      <div
        className="myworks-title"
        data-aos="fade-down"
      >
        <h1>My Latest Work</h1>
        <p>Projects Built With Modern Technologies</p>
      </div>

      {/* Cards */}
      <div className="myworks-container">

        {mywork_data.map((work, index) => (

          <div
            key={index}
            className="myworks-format"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >

            {/* Image */}
            <div className="mywork-img-wrapper">

              <img
                src={work.w_img}
                alt={work.w_title}
                className="mywork-img"
              />

            </div>

            {/* Content */}
            <div className="mywork-content">

              <h3>{work.w_title}</h3>

              <p>{work.w_desc}</p>

              {/* Technologies */}
              <div className="tech-stack">

                {work.w_tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              {/* Buttons */}
              <div className="project-buttons">

                <a
                  href={work.w_github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default MyWork;