// import { useNavigate } from "react-router-dom";
import "../App.css";
import hyperloopGraphic from "../assets/HexapodNoShell.png";
import ouroGraphic from "../assets/ouroLogo2.png";
import { Container } from "@mantine/core";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "ux-1",
    title: "ATLS4620 - User Experience 1",
    image: ouroGraphic,
    text: "text",
  },
  {
    id: "hyperloop",
    title: "CU Hyperloop",
    image: hyperloopGraphic,
    text: "text",
  },
  {
    id: "ouro",
    title: "Ouro Room Collective",
    image: ouroGraphic,
    text: "text",
  },
];

export default function Projects() {
  return (
    <div className="page-container">
      <div>
        {/* <div className="page-header">
          <h1>projects</h1>
        </div> */}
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
                          src={project.image}
                          alt={project.title}
                        />
                      </Link>
                    </div>
                    <div className="project-text">
                      <p>{project.text}</p>
                    </div>
                  </>
                );
              } else if (index % 3 === 1) {
                content = (
                  <>
                    <div className="project-text">
                      <p>{project.text}</p>
                    </div>
                    <div className="project-title">
                      <Link to={`/projects/${project.id}`}>
                        <img
                          className="project-intro-img"
                          src={project.image}
                          alt={project.title}
                        />
                      </Link>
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
                          src={project.image}
                          alt={project.title}
                        />
                      </Link>
                    </div>
                    <div className="project-text">
                      <p>{project.text}</p>
                    </div>
                  </>
                );
              }

              return (
                <div key={project.id}>
                  <p className="project-title-text">{project.title}</p>
                  <div className="project-row">{content}</div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </div>
  );
}
