import { useParams } from "react-router-dom";
import { projectData } from "../data/ProjectData";
// import { Link } from "react-router-dom";

export default function ProjectPage() {
  const { id } = useParams();
  const project = projectData.find((p) => p.id === id);

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="project-page-container">
      {/* <Link to="/projects" className="circle-back-button">
        <span className="arrow">←</span>
      </Link> */}
      {/* TITLE */}
      <h1 className="project-title">{project.title}</h1>

      {/* SHORT DESCRIPTION */}
      <div className="descriptions">
        <p className="project-short-desc">{project.shortDescription}</p>

        {/* MAIN IMAGE */}
        <img
          className="project-main-image"
          src={project.homeImage}
          alt={project.title}
        />

        {/* LONG DESCRIPTION */}
        {project.longDescription && (
          <p className="project-long-desc">{project.longDescription}</p>
        )}

        {/* PROCESS IMAGES (WRAP GRID) */}
        {project.processImages && (
          <div className="project-image-grid">
            {project.processImages.map((src, i) => (
              <img
                key={i}
                className="project-grid-image"
                src={src}
                alt={`process-${i}`}
              />
            ))}
          </div>
        )}

        {/* OPTIONAL EXTRA DESCRIPTION */}
        {project.extraDescription && (
          <p className="project-extra-desc">{project.extraDescription}</p>
        )}
      </div>
    </div>
  );
}
