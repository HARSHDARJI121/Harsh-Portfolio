import noImage from "../assets/no-image.png";

const Projects = ({ data = [] }) => {
  return (
    <section className="projects-container" id="projects">
      <div className="projects-header">
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-subtitle">
          Recent work and applications I've built
        </p>
      </div>

      <div className="projects-grid">
        {data.length === 0 ? (
          <p className="no-projects">No projects available</p>
        ) : (
          data.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img
                  src={project.image || noImage}
                  alt={project.p_name || "Project image"}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = noImage;
                  }}
                />
              </div>

              <div className="project-content">
                <h3 className="project-name">{project.p_name}</h3>
                <p className="project-description">{project.description}</p>

                {project.tech_stack && (
                  <p className="project-stack">
                    <strong>Tech Stack:</strong> {project.tech_stack}
                  </p>
                )}

                <div className="project-links">
                  {project.github_link && (
                    <a
                      href={project.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link github-link"
                    >
                      GitHub
                    </a>
                  )}

                  {project.live_link && (
                    <a
                      href={project.live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live-link"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Projects;
