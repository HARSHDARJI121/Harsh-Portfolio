import { useEffect, useState } from "react";
import API from "../services/api";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Certificates from "../components/Certificates";
import harshImg from "../assets/harsh.jpg";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";

const Home = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    API.get("/skills").then(res => setSkills(res.data));
    API.get("/projects").then(res => setProjects(res.data));
    API.get("/certificates").then(res => setCertificates(res.data));
  }, []);

  return (
    <div className="home-container">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <h1 className="hero-title">Web-Developer & App-developer</h1>
        <p className="hero-subtitle">
          Crafting beautiful, responsive web applications with modern technologies.
          Passionate about clean code and user experience.
          Learning and growing every day in the world of development.
        </p>
        <a href="#contact" className="submit-btn">Get In Touch</a>
      </section>

      {/* About Section */}
<section className="section" id="about">
  <h2 className="section-title">About Me</h2>

  <div className="about-container">
    {/* LEFT IMAGE */}
    <div className="about-image">
      <img
        src={harshImg}
        alt="About Me"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="about-content">
      <p>
        I'm a passionate developer with expertise in modern web technologies.
        I love building applications and Websites that are not only functional but also provide
        exceptional user experiences. My approach combines technical excellence
        with creative problem-solving.
      </p>
    </div>
  </div>
</section>


      {/* Skills Section */}
      <section className="section" id="skills">
        <Skills data={skills} />
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <h2 className="section-title">Projects</h2>
        <Projects data={projects} />
      </section>

      {/* Certificates Section */}
      <section className="section" id="certificates">
        <h2 className="section-title">Certificates</h2>
        <Certificates data={certificates} />
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2 className="contact-title">Contact Me</h2>
        <Contact data={Contact} />
      </section>
    </div>
  );
};

export default Home;