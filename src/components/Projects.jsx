import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projectsData } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5 display-5 text-uppercase">
          Featured Projects
        </h2>
        <div className="row">
          {projectsData.map((project) => (
            <div key={project.id} className="col-12 col-md-6 col-lg-4 mb-5">
              <div className="card h-100 shadow border-0 rounded-4 overflow-hidden">
                <div className="border-bottom" style={{ height: "160px", backgroundColor: "var(--card-bg)" }}>
                  <img
                    src={project.images}
                    alt={project.title}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", }}
                  />
                </div>
                <div className="card-body d-flex flex-column p-4">
                  <h3 className="card-title fw-bold h5 mb-3">
                    {project.title}
                  </h3>
                  <p className="card-text text-muted flex-grow-1 small">
                    {project.desc}
                  </p>
                  <div className="mb-4">
                    <p className="fw-bold small text-uppercase text-secondary mb-2">
                      Tech Stack:
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      {project.tech.map((techItem, index) => (
                        <span key={index} className="fs-5 text-dark tech-tooltip-wrapper">
                          {techItem.icon}
                          <span className="tooltip-text">{techItem.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-sm d-flex align-items-center gap-2 flex-grow-1 justify-content-center"
                    >
                      <FaGithub /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm d-flex align-items-center gap-2 flex-grow-1 justify-content-center"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
