import { useEffect } from "react";

function App() {
  useEffect(() => {
    if (window.location.hash === "#education") {
      document.getElementById("education")?.scrollIntoView();
    }
  }, []);
  return (
    <>
      <header className="navbar">
        <a href="/" className="logo">
          Ali Mohsen
        </a>

        <nav>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <span className="mobile-nav-break" />
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-label">SOFTWARE DEVELOPER</p>

            <h1>Ali Mohsen</h1>

            <p className="hero-description">
              Software Developer, American University of Beirut Graduate, Interested in Mathematics, Theoretical CS, HPC, and AI Systems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button primary">
                View Projects
              </a>

              <a
                href="/Ali-Mohsen-CV.pdf"
                className="button secondary"
                target="_blank"
                rel="noopener noreferer"
              >
                Download CV
              </a>
            </div>

            <div className="hero-links">
              <a
                href="https://github.com/amoh909"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/icons/github.svg" alt="" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/alimohsen5/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/icons/linkedin.svg" alt="" />
                LinkedIn
              </a>

              <a href="mailto:ali2moh.04@gmail.com">
                <img src="/icons/email.svg" alt="" />
                Email
              </a>
            </div>
          </div>
          <img
            className="hero-photo"
            src="/prof_pic.jpeg"
            alt="Ali Mohsen at graduation"
            width="280"
            height="350"
          />
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="section-label">SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

          <div className="projects-grid">
            <article className="project-card">
              <div>
                <p className="project-number">01</p>
                <p className="project-category">HIGH-PERFORMANCE COMPUTING</p>
                <h3>Sparse Lower Triangular Matrix Solver (CUDA)</h3>
                <p>
                  GPU-accelerated sparse triangular system solver using CUDA,
                  exploring parallel algorithms and performance optimization for
                  sparse linear algebra to achieve up to a 577x speedup.
                </p>
              </div>

              <div className="project-footer">
                <span>C++ · CUDA · GPU Computing</span>
                <a
                  href="https://drive.google.com/file/d/1L9WFoNtrKNnxXI4ZBROpEWr4vSroxkT1/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project →
                </a>
              </div>
            </article>

            <article className="project-card">
              <div>
                <p className="project-number">02</p>
                <p className="project-category">DEEP LEARNING</p>
                <h3>Brain Tumor Segmentation (LGG)</h3>
                <p>
                  Deep learning project using a U-Net architecture to segment
                  lower-grade glioma tumors from brain MRI images.
                </p>
              </div>

              <div className="project-footer">
                <span>Python · PyTorch · U-Net</span>
                <a
                  href="https://github.com/amoh909/Brain-Tumor-Segmentation-LGG"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project →
                </a>
              </div>
            </article>

            <article className="project-card">
              <div>
                <p className="project-number">03</p>
                <p className="project-category">FULL-STACK / DATA</p>
                <h3>MENA EconLens</h3>
                <p>
                  Full-stack economic intelligence dashboard for exploring and
                  comparing macroeconomic indicators across MENA countries using
                  World Bank data.
                </p>
              </div>

              <div className="project-footer">
                <span>Python · Django · React · TypeScript · PostgreSQL</span>
                <a
                  href="https://github.com/amoh909/MENA-EconLens"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project →
                </a>
              </div>
            </article>

            <article className="project-card">
              <div>
                <p className="project-number">04</p>
                <p className="project-category">AI ENGINEERING / RAG</p>
                <h3>Enterprise Knowledge Copilot</h3>
                <p>
                  FastAPI-based Retrieval-Augmented Generation system for
                  answering questions over enterprise documents using semantic
                  retrieval, grounded LLM responses, and source attribution.
                </p>
              </div>

              <div className="project-footer">
                <span>Python · FastAPI · RAG · Sentence Transformers · Docker · Groq</span>
                <a
                  href="https://github.com/amoh909/enterprise-knowledge-copilot"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project →
                </a>
              </div>
            </article>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <p className="section-label">EXPERIENCE</p>
            <h2>Where I've Worked</h2>
          </div>

          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>Software Developer</h3>
                  <p className="experience-company">Quantum Trading Company</p>
                </div>

                <span className="experience-date">Oct 2026 - Present</span>
              </div>

              <ul
                className="experience-description"
                style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}
              >
              </ul>

              <div className="experience-tech">
                <span>Python</span>
                <span>PostgreSQL</span>
                <span>Odoo</span>
                <span>XML</span>
                <span>Git</span>
              </div>
            </article>


            <article className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>Software Development Intern</h3>
                  <p className="experience-company">Quantum Trading Company</p>
                </div>

                <span className="experience-date">Aug 2026 - Sep 2026</span>
              </div>

              <ul
                className="experience-description"
                style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}
              >
              </ul>

              <div className="experience-tech">
                <span>Python</span>
                <span>PostgreSQL</span>
                <span>Odoo</span>
                <span>XML</span>
              </div>
            </article>

            <article className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>Frontend Development Intern</h3>
                  <p className="experience-company">
                    Ciatek IT & Software Solutions
                  </p>
                </div>

                <span className="experience-date">Jun 2025 - Aug 2025</span>
              </div>

              <ul
                className="experience-description"
                style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}
              >
              </ul>

              <div className="experience-tech">
                <span>React</span>
                <span>TypeScript</span>
                <span>Tailwind CSS</span>
                <span>shadcn/ui</span>
              </div>
            </article>
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-heading">
            <p className="section-label">EDUCATION</p>
            <h2>Education</h2>
          </div>

          <div className="education-item">
            <div className="education-header">
              <div>
                <h3>American University of Beirut</h3>
                <p>B.S. in Computer Science · Minor in Mathematics</p>
              </div>

              <span>2023-2026</span>
            </div>

            <div className="education-details">
              <span>Beirut, Lebanon</span>
            </div>

            <div className="education-coursework">
              <p>Relevant Coursework</p>
              <span>
                Machine Learning · GPU Computing · Optimization & Non-Linear
                Programming · Design & Analysis of Algorithms · Data Structures
                · Theory of Computation · Operating Systems · Software
                Engineering · Database Systems · Honors Linear Algebra I ·
                Introduction to Analysis · Introduction to Abstract Algebra
              </span>
            </div>
            <a className="coursework-link" href="/coursework">
              View Complete Coursework →
            </a>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="section-label">SKILLS</p>
            <h2>Technical Skills</h2>
          </div>

          <div className="skills-list">
            <div className="skill-group">
              <h3>Languages</h3>
              <p>
                Python · Java · C++ · C · JavaScript · TypeScript · SQL · HTML ·
                CSS · XML
              </p>
            </div>

            <div className="skill-group">
              <h3>Frameworks & Libraries</h3>
              <p>
                Django · Node.js · Spring Boot · FastAPI · React · Tailwind CSS · PyTorch · TensorFlow ·
                Scikit-learn 
              </p>
            </div>

            <div className="skill-group">
              <h3>AI & ML</h3>
              <p>
                RAG · Transformers · Deep Learning · CNNs · Image Segmentation ·
                XGBoost
              </p>
            </div>

            <div className="skill-group">
              <h3>Databases</h3>
              <p>PostgreSQL · SQLite</p>
            </div>

            <div className="skill-group">
              <h3>Systems & Computing</h3>
              <p>CUDA · GPU Computing · Parallel Computing · Linux</p>
            </div>

            <div className="skill-group">
              <h3>Tools & Cloud</h3>
              <p>Git · GitHub · AWS · Docker · Odoo · Odoo.sh · REST APIs</p>
            </div>

            <div className="skill-group">
              <h3>Spoken Languages</h3>
              <p>English · Arabic (Native)</p>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="section-label">ABOUT ME</p>
            <h2>A little about me</h2>
          </div>

          <div className="about-content">
            <p>
              I'm naturally curious and tend to find myself learning about
              things simply because I find them interesting. In computer
              science, I'm particularly drawn to algorithms, complexity theory,
              theory of computation, and GPU computing. I'm also deeply
              interested in mathematics, especially abstract algebra and number
              theory. 
            </p>

            <p>
              I'm an individual with a wide range of interests. Outside of computer science and mathematics, I'm very interested
              in history, Arabic Language, and literature in general. 
            </p>

            <p>
              I like working out, doing jigsaw puzzles, collecting books (I currently have ~1000 physical books, database coming out soon), and exploring new stuff (Basically anything—the last thing I was exploring, as of writing this, was the geographic and administrative subdivisions of the United Kingdom).
            </p>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <p className="section-label">CONTACT</p>
            <h2>Let's connect.</h2>
          </div>

          <div className="contact-content">
            <p>
              I'm currently open to software/AI engineering and research
              opportunities, as well as interesting projects. If you'd like to
              get in touch about an opportunity, a project, research, or
              anything else, you can reach me through the links below.
            </p>

            <div className="contact-links">
              <a href="mailto:ali2moh.04@gmail.com">
                <img src="/icons/email.svg" alt="" />
                Email
              </a>

              <a
                href="https://github.com/amoh909"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/icons/github.svg" alt="" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/alimohsen5/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/icons/linkedin.svg" alt="" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Ali Mohsen</p>
      </footer>
    </>
  );
}

export default App;
