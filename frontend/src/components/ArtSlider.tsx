import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ouro1 from "../assets/artwork/ouro-1.jpg";
import ouro2 from "../assets/artwork/ouro-2.jpg";
import p1 from "../assets/artwork/procreate-1.jpg";
import p2 from "../assets/artwork/procreate-2.jpg";
import p3 from "../assets/artwork/procreate-3.jpg";
import p4 from "../assets/artwork/procreate-4.jpg";
import p5 from "../assets/artwork/procreate-5.jpg";
import p6 from "../assets/artwork/procreate-6.jpg";

const art = [p1, p4, p5, p3, p2,  p6, ouro1, ouro2];

export default function ArtSlider() {
  useEffect(() => {
    art.forEach((img) => {
      const image = new Image();
      image.src = img;
    });
  }, []);
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % art.length);
  const prev = () => setIndex((i) => (i - 1 + art.length) % art.length);

  return (
    <motion.div
      className="art-section-wrapper"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h2 className="art-title">Some of my artwork</h2>

      <div className="art-slider-frame">
        <motion.img
          key={index}
          src={art[index]}
          className="art-slide"
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        {/* arrows */}
        <button className="art-arrow left" onClick={prev}>
          ‹
        </button>
        <button className="art-arrow right" onClick={next}>
          ›
        </button>
      </div>

      {/* dots */}
      <div className="art-dots">
        {art.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </motion.div>
  );
}
