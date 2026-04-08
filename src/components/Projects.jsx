import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./projects.css";

const PROJECTS = [
  {
    title: "🏦 Real-Time Onboarding System",
    desc: "Engineered onboarding workflows for high-value banking transactions with improved throughput and reliability.",
    ss: "/TCS.jpg",
    tech: ["PEGA","Service Bench","Java", "Spring Boot", "Oracle","PostgreSQL","Graphql", "Control-M"],
  },
  {
    title: "🛡 Investigation Loss Mitigation Platform",
    desc: "Built cloud-native insurance domain application with scalable microservices and secure service integrations.",
    ss: "/portfolio.jpg",
    tech: ["Spring Boot","PostgreSQL","JAVA","Docker","Micro services", "AWS Lambda", "S3", "ECS"],
  },
  {
    title: "🏥 Hospital Portal",
    desc: "Delivered full-stack hospital operations portal with maintainable backend architecture and Vue.js-based frontend integration.",
    ss: "/photo.jpg",
    tech: ["Java", "Spring Boot", "Vue.js", "REST APIs"],
  },
  {
    title: "💳 Easy Finance Tracker",
    desc: "Built an AI-enhanced finance tracker with voice-enabled expense input and analytics-focused backend APIs.",
    ss: "/ProfileX.png",
    tech: ["Spring Boot", "React Native","PostgreSQL", "Render","Supabase", "GitHub Copilot"],
  },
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
          Professional backend and full-stack projects aligned with enterprise delivery experience.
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
