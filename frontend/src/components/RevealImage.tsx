import { useEffect, useState } from "react";
import drawing from "../assets/top-colored.png"; // replace path as needed

export default function RevealImage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerPoint = 200; // adjust based on where you want the drawing to appear

      if (scrollY > triggerPoint) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <img
      src={drawing}
      alt="Scroll drawing"
      className={`scroll-fade-in ${visible ? "visible" : ""}`}
    />
  );
}