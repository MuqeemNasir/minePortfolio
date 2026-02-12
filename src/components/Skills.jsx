import { skillsData } from "../data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-5"
    >
      <div className="container">
        <div className="mb-5">
          <h2 className="display-4 fw-bold mb-2" style={{color: 'var(--text-color)'}}>Tech Stack</h2>
          <p className="lead text-muted">Technologies and tools I work with</p>
          <div
            className="bg-primary"
            style={{ height: "4px", width: "100px" }}
          ></div>
        </div>
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-md-4">
          {skillsData.map((skill, index) => (
            <div key={index} className="col">
              <div className="skill-card h-100">
                <span className="fs-2 text-primary">{skill.icon}</span>
                <span className="fw-bold ">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
