import React from "react";
import "./About.css";

const About = () => {
  const skills = [
    { name: "React.js", level: "90%" },
    { name: "Next.js", level: "85%" },
    { name: "Node.js & Express.js", level: "83%" },
    { name: "MongoDB & PostgreSQL", level: "80%" },
     { name: "REST APIs & Auth", level: "75%" },
      { name: "DSA & Problem Solving", level: "82%" },
    { name: "Docker", level: "70%" },
    { name: "Cloud Fundamentals", level: "65%" },
   
  ];

  const technologies = [
    "React.js",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "Prisma",
    "Git& GitHub",
    "TypeScript",
    "REST APIs",
    "JWT Auth",
    "DSA",
    "Docker",
    "Cloud",
    "DevOps",
  ];

  return (
    <div id="about" className="about">
      {/* Background Glow */}
      <div className="about-blur about-blur-1"></div>
      <div className="about-blur about-blur-2"></div>

      {/* Title */}
      <div className="about-title" data-aos="fade-down">
      
        <h1>
          <span> About Me</span>
        </h1>

        <p>Passionate Full-Stack Developer crafting modern web experiences.</p>
      </div>

      {/* Main Section */}
      <div className="about-sections">
        <div className="about-right">

          {/* About Card */}
          <div className="about-card" data-aos="fade-up">

           <div className="about-para">

  <p>
    I'm <strong>Riya Bansal</strong>, a Computer Science & Engineering
    student at <strong>Rajasthan Technical University (RTU), Kota</strong>.
    I enjoy turning ideas into interactive, scalable, and user-friendly web
    applications that combine clean design with efficient backend logic.
  </p>

  <p>
    My core expertise lies in
    <strong> React.js, Next.js, Node.js, Express.js, MongoDB, PostgreSQL,
    JavaScript,</strong> and
    <strong> REST APIs</strong>. From designing responsive interfaces to
    developing secure backend services and database architecture, I enjoy
    working across the complete development lifecycle.
  </p>

  <p>
    Beyond development, I continuously strengthen my
    <strong> Data Structures & Algorithms</strong> skills to write efficient
    and optimized solutions. I'm also expanding my knowledge in
    <strong> Cloud Computing, Docker, DevOps,</strong> and
    <strong> AI-powered applications</strong> to build scalable,
    production-ready software that creates real-world impact.
  </p>

</div>
          </div>

          {/* Technical Skills */}

          <div className="about-skills" data-aos="fade-up">

            <h3>Technical Skills</h3>

            {skills.map((skill, index) => (

              <div
                className="about-skill"
                key={index}
                data-aos="zoom-in"
                data-aos-delay={index * 50}
              >
                <div className="skill-info">
                  <p>{skill.name}</p>

                  <span>{skill.level}</span>
                </div>

                <div className="skill-bar">

                  <div
                    className="skill-fill"
                    style={{ width: skill.level }}
                  ></div>

                </div>

              </div>

            ))}

          </div>

          {/* Technologies */}

          <div
            className="about-tech"
            data-aos="fade-up"
          >

            <h3>Technologies & Interests</h3>

            <div className="tech-tags">

              {technologies.map((tech, index) => (

                <span
                  key={index}
                  className="tech-tag"
                >
                  {tech}
                </span>

              ))}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default About;