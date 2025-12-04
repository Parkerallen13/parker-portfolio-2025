import { useEffect, useState } from "react";
import "../App.css";

interface Section {
  id: string;
  label: string;
}

interface SideNavProps {
  sections: Section[];
}

export default function SideNav({ sections }: SideNavProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="vertical-nav-container">
      {sections.map((section) => (
        <div key={section.id} style={{ display: "flex", alignItems: "center" }}>
          <button
            className={`nav-dot-button ${
              activeSection === section.id ? "active" : ""
            }`}
            onClick={() => scrollToSection(section.id)}
            aria-label={section.label}
            title={section.label}
          >
            <span className="inner-dot" />
          </button>
          <span style={{ marginLeft: "0.5rem", fontSize: "0.9rem" }}>
            {section.label}
          </span>
        </div>
      ))}
    </div>
  );
}
