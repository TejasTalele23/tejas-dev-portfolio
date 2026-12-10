
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Laptop,
  MapPin,
} from "lucide-react";
import "./About.css";

const highlights = [
  {
    icon: GraduationCap,
    title: "Computer Engineering",
    description: "B.E. graduate · University of Mumbai",
  },
  {
    icon: Laptop,
    title: "Advanced Computing",
    description: "PGCP-AC · C-DAC",
  },
  {
    icon: Code2,
    title: "Development Focus",
    description: "Java · Backend · Full Stack",
  },
  {
    icon: MapPin,
    title: "Based in India",
    description: "Open to software engineering opportunities",
  },
];

function About() {
  return (
    <section id="about" className="about-section container">
      <motion.div
        className="about-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">A LITTLE ABOUT ME</p>
        <h2>
          Beyond the <span>Code.</span>
        </h2>
      </motion.div>

      <div className="about-layout">
        <motion.div
          className="about-description"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="about-intro">
            Hello, I'm <span>Tejas Talele.</span>
          </p>

          <h3>
            A Computer Engineer passionate about
            building software and solving problems.
          </h3>

          <p>
            I completed my Bachelor's degree in Computer
            Engineering from the University of Mumbai and
            am currently pursuing the PG Certificate
            Programme in Advanced Computing (PGCP-AC)
            at C-DAC.
          </p>

          <p>
            My technical interests include Java development,
            backend engineering, data structures and algorithms,
            databases, and modern web technologies.
            I enjoy learning how systems work and turning
            ideas into practical applications.
          </p>

          <p>
            I'm working towards becoming a well-rounded
            Software Engineer through continuous learning,
            hands-on projects and problem solving.
          </p>

          <a href="#projects" className="about-project-link">
            Explore my work <span>↗</span>
          </a>
        </motion.div>

        <div className="about-highlights">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="about-highlight"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="about-highlight-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
