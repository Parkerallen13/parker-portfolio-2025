// ProjectData.ts
import hyperloopGraphic from "../assets/hyperloop-gear.png";
import ouroGraphic from "../assets/ouroLogo2.png";
import ux1Gif from "../assets/ux1Gif.gif";
// import procreate5 from "../assets/artwork/procreate-5.jpg";
import constructionWeb from "../assets/under-construction.jpg";
import constructionImg from "../assets/image-construction2.png";

export interface ProjectContent {
  id: string;
  title: string;
  shortDescription: string;
  homeImage: string; // used ONLY on Home page
  mainImage: string; // used ONLY on Project page
  longDescription?: string;
  processImages?: string[];
  extraDescription?: string;
}

export const projectData: ProjectContent[] = [
  {
    id: "ux-1",
    title: "ATLS4620 - User Experience 1",

    shortDescription:
      "User-centered redesign exploring hierarchy, layout, and usability.",

    homeImage: ux1Gif,
    mainImage: ux1Gif, // your real hero image

    longDescription:
      "This project explored user-centered design principles through research, wireframes, prototyping, and multiple rounds of user testing. I redesigned page flows, clarified information hierarchy, and improved accessibility.",

    processImages: [constructionImg, constructionImg, constructionImg],

    extraDescription:
      "This project taught me how to structure UX research and apply insights into clean, intuitive interfaces.",
  },

  {
    id: "hyperloop",
    title: "CU Hyperloop",

    shortDescription:
      "A full visual identity + website refresh for CU Hyperloop.",

    homeImage: hyperloopGraphic,
    mainImage: constructionWeb,

    longDescription:
      "I redesigned the team's entire brand system, updated logos, built a React website...",

    processImages: [constructionImg, constructionImg, constructionImg],

    extraDescription:
      "This project helped me grow in React, branding systems, and high-level UX decision-making.",
  },

  {
    id: "ouro",
    title: "Ouro Room Collective",

    shortDescription: "Branding & web design for a creative collective.",

    homeImage: ouroGraphic,
    mainImage: constructionWeb,

    longDescription:
      "I created a full identity system, refined the visual direction...",

    processImages: [constructionImg, constructionImg, constructionImg],

    extraDescription:
      "This project allowed me to combine visual identity design with front-end development...",
  },
];
