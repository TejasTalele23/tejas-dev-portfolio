
import { motion } from "framer-motion";
import { GraduationCap, Code2, Laptop } from "lucide-react";
import "./Journey.css";

const milestones = [
  {
    year: "2022",
    number: "01",
    title: "The Engineering Journey Begins",
    subtitle: "Bachelor of Engineering",
    institution: "University of Mumbai",
    description:
      "Started my journey in Computer Engineering, building a foundation in programming, computer science, databases and software development.",
    icon: GraduationCap,
    status: "STARTED",
  },
  {
    year: "2026",
    number: "02",
    title: "Completed Computer Engineering",
    subtitle: "B.E. in Computer Engineering",
    institution: "University of Mumbai",
    description:
      "Completed my bachelor's degree with a CGPA of 7.56, strengthening my understanding of core computer engineering concepts.",
    icon: Code2,
    status: "COMPLETED",
  },
  {
    year: "2026 — PRESENT",
    number: "03",
    title: "Advancing My Computing Skills",
    subtitle: "PG Certificate Programme in Advanced Computing",
    institution: "C-DAC",
    description:
      "Currently pursuing PGCP-AC, focusing on Java programming, data structures and algorithms, database technologies, web development and software engineering.",
    icon: Laptop,
    status: "IN PROGRESS",
  },
];

function Journey() {
  return (
    <section id="journey" className="journey-section container">
      <motion.div
        className="journey-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">MY BACKGROUND</p>

        <h2>
          The Journey <span>So Far.</span>
        </h2>

        <p>
          Every step, every lesson, and every experience
          has shaped the developer I'm becoming.
        </p>
      </motion.div>

      <div className="journey-timeline">
        <div className="timeline-line"></div>

        {milestones.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className={`timeline-item ${
                index % 2 === 0 ? "timeline-left" : "timeline-right"
              }`}
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="timeline-marker">
                <span>{item.number}</span>
              </div>

              <article className="journey-card">
                <div className="journey-card-top">
                  <span className="journey-year">{item.year}</span>

                  <span
                    className={`journey-status ${
                      item.status === "IN PROGRESS"
                        ? "status-current"
                        : ""
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="journey-icon">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3>{item.title}</h3>

                <h4>{item.subtitle}</h4>

                <p className="journey-institution">
                  {item.institution}
                </p>

                <p className="journey-description">
                  {item.description}
                </p>
              </article>
            </motion.div>
          );
        })}
      </div>

      <div className="journey-bottom-note">
        <span className="journey-note-dot"></span>
        <p>
          The journey continues. Always learning, building
          and improving.
        </p>
      </div>
    </section>
  );
}

export default Journey;
