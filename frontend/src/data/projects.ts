export interface ProjectContent {
  id: string;
  title: string;
  descriptionShort: string;
  mainImage: string;

  descriptionLong?: string;       // optional
  processImages?: string[];       // optional
  descriptionExtra?: string;      // optional
}

export const projectData: ProjectContent[] = [
  {
    id: "hyperloop",
    title: "CU Hyperloop",
    descriptionShort: "A semester-long redesign focused on brand identity and front-end development.",
    mainImage: "/assets/hyperloop-hero.png",

    descriptionLong:
      "Here you explain your role, constraints, research, etc. This is smaller body text, meant for deeper context about the project.",

    processImages: [
      "/assets/hyperloop-1.png",
      "/assets/hyperloop-2.png",
      "/assets/hyperloop-3.png",
    ],

    descriptionExtra:
      "Another optional section where you can describe results, reflections, next steps, or lessons learned."
  },

  {
    id: "ouro",
    title: "Ouro Room Collective",
    descriptionShort: "Branding, identity development, and website build for a creative collective.",
    mainImage: "/assets/ouro-hero.png",

    descriptionLong:
      "Talk about the design direction, how you approached moodboards, colors, typography, etc.",

    processImages: [
      "/assets/ouro-1.png",
      "/assets/ouro-2.png",
    ]
  }
];