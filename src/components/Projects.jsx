
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Image,
  FileText,
  Activity,
  Code2,
  Users,
  History,
  MessageSquare,
  Play,
  Database,
} from "lucide-react";
import "./Projects.css";

const editorFeatures = [
  {
    icon: Users,
    title: "Real-Time Collaboration",
    description:
      "Synchronizes edits and collaborator cursors using Yjs CRDT and WebSockets.",
  },
  {
    icon: Code2,
    title: "Multi-File Workspace",
    description:
      "Create, rename, switch and delete files with automatic language detection.",
  },
  {
    icon: History,
    title: "Version History",
    description:
      "Save named snapshots and restore previous versions of your code.",
  },
  {
    icon: MessageSquare,
    title: "Room Chat & Spectator Mode",
    description:
      "Communicate inside rooms and share read-only workspace links.",
  },
  {
    icon: Play,
    title: "Code Execution & Live Preview",
    description:
      "Run JavaScript and preview HTML, CSS and JavaScript projects.",
  },
  {
    icon: BrainCircuit,
    title: "AI Pair Programmer",
    description:
      "Get AI-powered coding assistance using the active file and prompt.",
  },
];

const asdFeatures = [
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

function ProjectCard({
  number,
  status,
  category,
  title,
  highlightedTitle,
  description,
  features,
  technologies,
  github,
  children,
  disclaimer,
}) {
  return (
    <motion.article
      className="featured-project"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="project-topline">
        <span>PROJECT // {number}</span>
        <span className="project-status">{status}</span>
      </div>

      <div className="project-content">
        <div className="project-info">
          <p className="project-category">{category}</p>

          <h3>
            {title}
            <span> {highlightedTitle}</span>
          </h3>

          <p className="project-description">{description}</p>

          <div className="project-features">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="project-feature" key={feature.title}>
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
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-actions">
            <a
              href={github}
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

        {children}
      </div>

      {disclaimer && (
        <p className="project-disclaimer">{disclaimer}</p>
      )}
    </motion.article>
  );
}

function EditorPreview() {
  return (
    <div className="project-visual">
      <div className="project-visual-header">
        <span className="visual-dot"></span>
        <span>COLLABORATIVE WORKSPACE</span>
        <span className="visual-live">LIVE ROOM</span>
      </div>

      <div className="editor-visual-body">
        <div className="editor-toolbar">
          <span>workspace / main</span>

          <div className="editor-users">
            <span className="editor-user">T</span>
            <span className="editor-user">A</span>
            <span className="editor-user">J</span>
          </div>
        </div>

        <div className="editor-workspace">
          <div className="editor-sidebar">
            <p className="editor-sidebar-title">EXPLORER</p>
            <div className="editor-file active">JS index.js</div>
            <div className="editor-file">CSS style.css</div>
            <div className="editor-file">HTML app.html</div>
          </div>

          <div className="editor-code">
            <div className="editor-code-line">
              <span className="editor-line-number">1</span>
              <span>
                <span className="code-keyword">const</span> editor = {"{"}
              </span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">2</span>
              <span>
                {"  "}name: <span className="code-string">"Tejas"</span>,
              </span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">3</span>
              <span>
                {"  "}mode: <span className="code-string">"collaborative"</span>,
              </span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">4</span>
              <span>
                {"  "}
                <span className="code-function">sync</span>: () =&gt; {"{"}
              </span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">5</span>
              <span>
                {"    "}
                <span className="code-keyword">return</span>{" "}
                <span className="code-string">"in sync"</span>;
                <span className="editor-cursor"></span>
              </span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">6</span>
              <span>{"  }"}</span>
            </div>

            <div className="editor-code-line">
              <span className="editor-line-number">7</span>
              <span>{"};"}</span>
            </div>
          </div>
        </div>

        <div className="editor-statusbar">
          <span>YJS · WEBSOCKET CONNECTED</span>
          <span>JAVASCRIPT</span>
        </div>
      </div>
    </div>
  );
}

function ASDPreview() {
  return (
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

        <p className="visual-title">Multimodal Analysis</p>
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

      <div className="projects-list">
        <ProjectCard
          number="001"
          status="Full-Stack Project"
          category="REAL-TIME SYSTEMS / FULL-STACK DEVELOPMENT"
          title="Real-Time Collaborative"
          highlightedTitle="Code Editor"
          description="A full-stack collaborative coding workspace where multiple users can edit code together in real time, manage files, communicate, restore snapshots and run code in a shared environment."
          features={editorFeatures}
          technologies={[
            "React",
            "TypeScript",
            "CodeMirror 6",
            "Yjs",
            "WebSockets",
            "Node.js",
            "LevelDB",
            "Docker",
            "Caddy",
          ]}
          github="https://github.com/TejasTalele23/Real-Time-Collaborative-Code-Editor/tree/main"
        >
          <EditorPreview />
        </ProjectCard>

        <ProjectCard
          number="002"
          status="Academic Project"
          category="MACHINE LEARNING / DEEP LEARNING"
          title="Autism Spectrum Disorder"
          highlightedTitle="Prediction System"
          description="A web-based multimodal screening application designed to support early ASD risk assessment using facial image analysis and behavioral questionnaire data."
          features={asdFeatures}
          technologies={[
            "Python",
            "Streamlit",
            "Flask",
            "Machine Learning",
            "CNN",
            "TensorFlow",
          ]}
          github="https://github.com/TejasTalele23/Autism-Detection-System"
          disclaimer="This application is intended for preliminary screening and awareness, not as a substitute for professional medical diagnosis."
        >
          <ASDPreview />
        </ProjectCard>
      </div>
    </section>
  );
}

export default Projects;
