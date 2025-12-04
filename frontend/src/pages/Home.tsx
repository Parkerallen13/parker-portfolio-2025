import "../App.css";
import { Container } from "@mantine/core";
import { Link } from "react-router-dom";
import headshot from "../assets/portfolio-headshot.jpeg";
import ArtSlider from "../components/ArtSlider";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import { useEffect } from "react";
import { projectData } from "../data/ProjectData";

const projects = projectData;

export default function Home() {
  useEffect(() => {
    requestAnimationFrame(() => {
      const lines = document.querySelectorAll<HTMLElement>(".scroll-line");

      const onScroll = () => {
        lines.forEach((line) => {
          const rect = line.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          const progress = Math.min(
            Math.max(1 - rect.top / windowHeight, 0),
            1
          );

          line.style.transform = `scaleX(${progress})`;
        });
      };

      window.addEventListener("scroll", onScroll);
      onScroll();

      return () => window.removeEventListener("scroll", onScroll);
    });
  }, []);
  return (
    <>
      <section id="about" className="page-container">
        <div>
          <div className="welcome-text">
            <h2 className="intro-text line1">Hi, i'm Parker!</h2>
            <h2 className="intro-text line2">Welcome to my portfolio...</h2>
          </div>

          <div className="about-row">
            <img className="headshot" src={headshot} />
            <div className="about-text">
              <p>
     I study Creative Technology and Design at CU Boulder and have a mix of interests, including graphic design, typography, 
     CSS, React.js, and some backend tools like Docker, AWS, and Django (in that order of skill). I recently started working 
     toward my goal of becoming a UI/UX designer and have been building my skills in Figma. My favorite parts of the creative 
     process are : [1] the early brainstorming and ideation stages —- seeing what other designers have done and pulling ideas from the 
     real world before starting something new and [2] the iteration phase later on, where I can explore different 
     directions and narrow everything down into a cleaner, more refined design.

              </p>
              <div className="about-links">
                <a
                  className="about-link"
                  href="https://www.linkedin.com/in/parker-alllen"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={28} />
                </a>

                <a
                  className="about-link"
                  href="https://www.instagram.com/designbyparkerallen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram size={28} />
                </a>

                <a
                  className="about-link"
                  href="https://github.com/Parkerallen13"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="page-container">
        <div>
          <div className="page-header">
            <h1>projects</h1>
          </div>
          <Container>
            <div className="project-list">
              {projects.map((project, index) => {
                let content;

                if (index % 3 === 0) {
                  content = (
                    <>
                      <div className="project-title">
                        <Link to={`/projects/${project.id}`}>
                          <img
                            className="project-intro-img"
                            src={project.homeImage}
                            alt={project.title}
                          />
                        </Link>
                      </div>
                      <div className="project-text">
                        <p>{project.shortDescription}</p>
                      </div>
                    </>
                  );
                } else if (index % 3 === 1) {
                  content = (
                    <>
                      <div className="project-title">
                        <Link to={`/projects/${project.id}`}>
                          <img
                            className="project-intro-img"
                            src={project.homeImage}
                            alt={project.title}
                          />
                        </Link>
                      </div>
                      <div className="project-text">
                        <p>{project.shortDescription}</p>
                      </div>
                    </>
                  );
                } else {
                  content = (
                    <>
                      <div className="project-title">
                        <Link to={`/projects/${project.id}`}>
                          <img
                            className="project-intro-img"
                            src={project.homeImage}
                            alt={project.title}
                          />
                        </Link>
                      </div>
                      <div className="project-text">
                        <p>{project.shortDescription}</p>
                      </div>
                    </>
                  );
                }

                return (
                  <>
                    <div key={project.id}>
                      <p className="project-title-text">{project.title}</p>
                      <div className="project-row">{content}</div>
                    </div>
                    <div className="scroll-line-container">
                      <div className="scroll-line"></div>
                    </div>
                  </>
                );
              })}
            </div>
          </Container>
        </div>
      </section>
      <section id="artwork" className="page-container">
        <div>
          <div className="page-header">
            <h1>When i'm not working...</h1>
          </div>
          <p className="free-time-text">

In my free time, I make digital art to keep the creative energy going. I like that it can be messy and impulsive, and the undo button is always there when I need it. I’m drawn to contrasting colors (I love color theory!) and simple, natural forms.
          </p>
          <ArtSlider />
        </div>
      </section>
    </>
  );
}
