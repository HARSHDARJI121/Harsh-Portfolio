import * as Icons from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

const Skills = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const skillsRef = useRef(null);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  return (
    <section className="skills-section" id="skills" ref={skillsRef}>
      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <h2 className="section-title">My Skills</h2>
          <p className="section-description">
            Technologies & tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className={`skills-grid ${isVisible ? "visible" : ""}`}>
          {data.map((skill, index) => {
            const Icon = Icons[skill.icon];
            const animationDelay = `${index * 0.05}s`;
            
            return (
              <div
                key={skill.id}
                className="skill-card"
                style={{ animationDelay }}
              >
                <div className="card-content">
                  {/* Icon */}
                  <div className="icon-wrapper">
                    {Icon ? (
                      <Icon className="skill-icon" />
                    ) : (
                      <Icons.FaCode className="skill-icon" />
                    )}
                  </div>
                  
                  {/* Skill Name */}
                  <h3 className="skill-name">{skill.skill_name}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;