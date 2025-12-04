// import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../App.css";
import headshot from "../assets/portfolio-headshot.jpeg";

export default function About() {
  return (
    <>
    <div className="page-container">
      <div>
        {/* <div className="page-header">
          <h1>about</h1>
        </div> */}
        <div className="about-row">
          <img className="headshot" src={headshot} />
          <div className="about-text">
            <p>
              I’m Parker, a designer who works best where structure and
              imagination meet. I pull inspiration from everywhere—other
              designers, color palettes, letters, textures—and turn it into work
              that feels intentional, expressive, and organized. My design style
              ranges from rough and grungey to light and clean, depending on the
              story I’m trying to tell. Whether I’m in Figma, writing code, or
              building a visual identity, I create with clarity, curiosity, and
              a whole lot of drive.
            </p>
            <div className="about-links">
              <Link className="about-link" to={""}>
                linkedin{" "}
              </Link>
              <Link className="about-link" to={""}>
                instagram{" "}
              </Link>
              <Link className="about-link" to={""}>
                github{" "}
              </Link>
            </div>
          </div>
        </div>
        <div className="about-bottom-section">
          <h1>in my free time...</h1>
        </div>
      </div>
    </div>
    </>
  );
}
