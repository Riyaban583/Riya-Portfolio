import React from "react";
import "./Achievements.css";
import Achievements_Data from "../../assets/achievements_data";

const Achievements = () => {
  return (
    <div id="achievements" className="services">

      {/* Background Glow */}
      <div className="achievement-blur achievement-blur-1"></div>
      <div className="achievement-blur achievement-blur-2"></div>

      {/* Title */}
      <div
        className="services-title"
        data-aos="fade-down"
      >
        <h1>Achievements</h1>
        <p>Internships, Hackathons & Technical Growth</p>
      </div>

      {/* Cards */}
      <div className="services-container">

        {Achievements_Data.map((item, index) => (

          <div
            key={index}
            className="services-format"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >

            {/* Number */}
            <div className="achievement-number">
              {item.s_no}
            </div>

            {/* Title */}
            <h2>{item.s_name}</h2>

            {/* Description */}
            <p>{item.s_desc}</p>

            

          </div>
        ))}

      </div>
    </div>
  );
};

export default Achievements;