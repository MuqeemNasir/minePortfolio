import { FaDownload } from "react-icons/fa";
import { myData } from "../data";

export default function Hero() {
  return (
    <section
      id="home"
      className="d-flex align-items-center min-vh-100"
    >
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 mx-auto text-start">
            <h5 className="text-primary fw-bold text-uppercase mb-3 mt-5">
              Hi, my name is
            </h5>
            <h1 className="fw-bold mb-2" style={{fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-color)'}}>{myData.name}</h1>
            <h2 className="fw-bold text-secondary mb-3" style={{fontSize: 'clamp(1.5rem, 3vw, 2.5rem)'}}>
              {myData.title}
            </h2>

            <p className="lead text-muted mb-5" style={{ maxWidth: "600px" }}>
              {myData.description}
            </p>

            <div className="d-flex flex-wrap gap-3 mb-5">
              <a
                href="#projects"
                className="btn btn-primary btn-lg px-4 shadow-sm"
              >
                View My Work
              </a>
              <a 
                href={myData.resumeLink} 
                download 
                className="btn btn-outline-dark btn-lg px-4 d-flex align-items-center gap-2"
              >
                <FaDownload /> Resume
              </a>
            </div>

            <div className="d-flex gap-4 justify-content-center justify-content-lg-start">
              {myData.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary fs-2 social-icon"
                  style={{ transition: "color 0.3s ease" }}
                  onMouseEnter={(e) =>
                    e.currentTarget.style.color = 'var("--primary-color")'
                  }
                  onMouseLeave={(e) =>
                    e.currentTarget.style.color = 'var("--secondary-color")'
                  }
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
