import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { myData } from "../data";

export default function Contact() {
    const emailObj = myData.socials.find(s => s.link.includes('mailto'))
    const githubObj = myData.socials.find(s => s.link.includes('github'))
    const linkedinObj = myData.socials.find(s => s.link.includes('linkedin'))

  return (
    <>
      <section id="contact" className="py-5">
        <div className="container">
          <div className="mb-5">
            <h2 className="display-5 fw-bold mb-4 text-uppercase" style={{color: 'var(--text-color)'}}>
              Get In Touch
            </h2>
            <p className="lead text-muted mb-5">
              I am currently looking for new opportunities as a Full Stack
              Developer. Whether you have a question, a project idea, or just
              want to say hi, my inbox is always open!
            </p>
            <div
              className="bg-primary"
              style={{ height: "4px", width: "100px" }}
            ></div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <a
                href={emailObj ? emailObj.link : "#" }
                className="contact-card h-100"
              >
                <div className="d-flex align-items-center gap-3 mb-2">
                    <FaEnvelope className="text-success fs-4" />
                    <h4 className="m-0 fw-bold">Email</h4>
                </div>
                <p className="text-muted m-0 small">mac786m@gmail.com</p>
              </a>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <a
                href={githubObj ? githubObj.link : '#'}
                target="_blank"
                rel="noreferrer"
                className="contact-card h-100"
              >
                <div className="d-flex align-items-center gap-3 mb-2">
                    <FaGithub className="text-success fs-4" />
                    <h4 className="m-0 fw-bold">GitHub</h4>
                </div>
                <p className="text-muted m-0 small">Follow on GitHub</p>
              </a>
            </div>
            
            <div className="col-12 col-md-6 col-lg-4">
              <a
                href={linkedinObj ? linkedinObj.link : '#'}
                target="_blank"
                rel="noreferrer"
                className="contact-card h-100"
              >
                <div className="d-flex align-items-center gap-3 mb-2">
                    <FaLinkedin className="text-success fs-4" />
                    <h4 className="m-0 fw-bold">LinkedIn</h4>
                </div>
                <p className="text-muted m-0 small">Connect on LinkedIn</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center py-4 border-top" style={{backgroundColor: 'var(--bg-color)', color: 'var(--text-color)', borderColor: 'var(--card-border)'}}>
        <div className="container">
          <p className="mb-0 text-muted small">
            &copy; {new Date().getFullYear()} {myData.name}. All rights
            reserved.
          </p>
          <p className="mb-0 text-muted small">Built with React $ Bootstrap</p>
        </div>
      </footer>
    </>
  );
}
