import "../App.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function Opening() {
  const navigate = useNavigate();
  const bgRef = useRef<HTMLDivElement>(null);

  // 🔧 animation state refs
  const smoothX = useRef(0);
  const smoothY = useRef(0);

  useEffect(() => {
    const el = bgRef.current!;
    if (!el) return;

    function handleMove(e: MouseEvent) {
      // relative to center
      const targetX =
        (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const targetY =
        (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

      const ease = 0.06;

      // update ref values (React-safe)
      smoothX.current += (targetX - smoothX.current) * ease;
      smoothY.current += (targetY - smoothY.current) * ease;

      const x = smoothX.current;
      const y = smoothY.current;

      // parallax
      el.style.backgroundPosition = `
        ${x * 50}px ${y * 50}px,
        ${x * 80}px ${y * 80}px,
        ${x * 110}px ${y * 110}px,
        ${x * 150}px ${y * 150}px,
        ${x * 190}px ${y * 190}px
      `;

      // 🎨 more subtle, centered color effects
      el.style.filter = `
        hue-rotate(${x * 10}deg)
        brightness(${1 + y * 0.015})
        saturate(${1 + Math.abs(x) * 0.02})
      `;
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={bgRef}
      className="opening-container animated-bg"
      onClick={() => navigate("/home")}
    >
      <div className="opening-text-container">
        <h1 className="intro-text line3">
          Welcome to Parker Allen's Portfolio...
        </h1>
        <h2 className="enter-text">
          click anywhere to enter
          <span className="bouncing-underline" />
        </h2>
      </div>
    </div>
  );
}
