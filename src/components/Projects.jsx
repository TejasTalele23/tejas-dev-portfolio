
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Image,
  FileText,
  Activity,
} from "lucide-react";
import "./Projects.css";

const features = [
  {
    icon: BrainCircuit,
    title: "Multimodal Screening",
    description:
      "Combines facial image analysis and behavioral questionnaire responses.",
  },
  {
    icon: Image,
    title: "Facial Image Analysis",
    description:
      "Uses a CNN-based deep learning model to analyze facial images.",
  },
  {
    icon: FileText,
    title: "Behavioral Assessment",
    description:
      "Evaluates questionnaire responses using a trained machine learning model.",
  },
  {
    icon: Activity,
    title: "Prediction Report",
    description:
      "Displays prediction results, confidence information and suggestions.",
  },
];

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.55.23 2.7.11 2.98.73.78 1.16 1.78 1.16 3 0 4.28-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects-section container">
      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">SELECTED WORK</p>

        <h2>
          Things I've <span>Built.</span>
        </h2>

        <p>
          A look at my work, experiments and practical
          application of software development concepts.
        </p>
      </motion.div>

      <motion.article
        className="featured-project"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="project-topline">
          <span>FEATURED PROJECT // 001</span>
          <span className="project-status">
            Academic Project
          </span>
        </div>

        <div className="project-content">
          <div className="project-info">
            <p className="project-category">
              MACHINE LEARNING / DEEP LEARNING
            </p>

            <h3>
              Autism Spectrum Disorder
              <span> Prediction System</span>
            </h3>

            <p className="project-description">
              A web-based multimodal screening application
              designed to support early ASD risk assessment
              using facial image analysis and behavioral
              questionnaire data.
            </p>

            <div className="project-features">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    className="project-feature"
                    key={feature.title}
                  >
                    <div className="project-feature-icon">
                      <Icon size={18} />
                    </div>

                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="project-tech">
              {[
                "Python",
                "Streamlit",
                "Flask",
                "Machine Learning",
                "CNN",
                "TensorFlow",
              ].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href="https://github.com/TejasTalele23/Autism-Detection-System"
                target="_blank"
                rel="noreferrer"
                className="project-github"
              >
                <GithubIcon />
                View on GitHub
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="project-visual">
            <div className="project-visual-header">
              <span className="visual-dot"></span>
              <span>ASD SCREENING SYSTEM</span>
              <span className="visual-live">PROJECT</span>
            </div>

            <div className="project-visual-body">
              <div className="visual-main-icon">
                <BrainCircuit size={65} strokeWidth={1.2} />
              </div>

              <p className="visual-title">
                Multimodal Analysis
              </p>

              <p className="visual-subtitle">
                Facial + Behavioral Assessment
              </p>

              <div className="visual-analysis">
                <div>
                  <span>FACIAL ANALYSIS</span>
                  <div className="visual-bar">
                    <span style={{ width: "85%" }}></span>
                  </div>
                </div>

                <div>
                  <span>QUESTIONNAIRE</span>
                  <div className="visual-bar">
                    <span style={{ width: "72%" }}></span>
                  </div>
                </div>
              </div>

              <div className="visual-footer">
                <span>ML MODEL</span>
                <span>DEEP LEARNING MODEL</span>
              </div>
            </div>
          </div>
        </div>

        <p className="project-disclaimer">
          This application is intended for preliminary
          screening and awareness, not as a substitute
          for professional medical diagnosis.
        </p>
      </motion.article>
    </section>
  );
}

export default Projects;
