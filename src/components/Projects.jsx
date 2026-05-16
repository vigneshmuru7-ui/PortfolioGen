import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./projects.css";

const PROJECTS = [
  {
    title: "🏦 Campaign Manager Application System",
    desc: "It is typically a lightweight web-based tool designed to help users plan, create, track, and manage marketing campaigns effectively.",
    ss: "/TCS.png",
    tech: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "🛡 Template Builder",
    desc: "It is a modern web tool that allows users to design customizable templates (like invoices, resumes, reports, or certificates) and export them as PDF documents.",
    ss: "/portfolio.png",
    tech: ["HTML", "CSS", "JavaScript", "React", "AWS S3"],
  },
  {
    title: "Gilead Website Redesign",
    desc: "Led the redesign of Gilead's corporate website, improving user experience and search engine optimization.",
    ss: "/photo.png",
    tech: ["HTML", "CSS", "JavaScript", "React", "AWS"],
  },
  {
    title: "TEVA Pharmacy Inventory Management System",
    desc: "Built a comprehensive inventory management system for TEVA pharmacies, streamlining stock tracking and order processing across multiple locations.",
    ss: "/ProfileX.png",
    tech: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MySQL"],
  },
  {
    title: "Portfolio Website",
    desc: "A web app that transforms a PDF resume into a fully designed portfolio website instantly — no manual setup needed. It extracts your resume text, structures it into clean JSON data, and injects it into ready-made templates to generate a personalized site in seconds.",
    ss: "/portfolio.png",
    tech: ["HTML", "CSS", "JavaScript", "React", "Python", "FastAPI"],
  }
];

export default function Projects() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

  return (
    <motion.section
      ref={sectionRef}
      className="projects-container"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      id="projects"
    >
      <motion.div
        className="projects-card"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.18 } },
        }}
      >
        {/* Title Animation */}
        <motion.h2
                  initial={{ x: -200, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="projects-title"
                >
          🚀My <span className="proj">Projects</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="projects-subtitle"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          Professional frontend and full-stack projects aligned with enterprise delivery experience.
        </motion.p>

        {/* Grid */}
        <div className="projects-grid">
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.45,
                    ease: "easeOut",
                    delay: idx * 0.1,
                  },
                },
              }}
              whileHover={{ scale: 1.04 }}
            >
              <motion.div
                className="project-image-wrapper"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img src={p.ss} alt={p.title} className="project-image" />
              </motion.div>

              <div className="project-content">
                <h3 className="project-heading">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
