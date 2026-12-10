import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Terminal, Braces } from "lucide-react";
import Scene3D from "./Scene3D";
import "./Hero.css";

const roles = ["Software Engineer", "Java Developer", "Full Stack Developer"];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.61 5.22-5.09 5.5.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 18H5V9h3v9ZM6.5 7.73a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46ZM19 18h-3v-4.38c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.46 2.84-1.46 3.04 0 3.39 2 3.39 4.6V18Z" />
    </svg>
  );
}
function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="hero-container container">
        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-intro-tag">
            <span className="hero-tag-line"></span>
            <span>HELLO, WORLD! I'M</span>
          </div>

          <h1 className="hero-name">
            TEJAS
            <span> TALELE</span>
            <span className="hero-name-dot">.</span>
          </h1>

          <div className="hero-role">
            <span className="role-prefix">&gt;</span>

            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                className="role-text"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>

            <span className="typing-cursor">_</span>
          </div>

          <p className="hero-description">
            Computer Engineer passionate about building reliable software,
            developing backend systems, and creating meaningful digital
            experiences. Currently exploring the world of Java and full-stack
            development.
          </p>

          {/* CTA BUTTONS */}
          <div className="hero-actions">
            <a href="#projects" className="hero-btn primary-btn">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-btn secondary-btn">
              Let's Connect
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <span className="social-label">FIND ME ON</span>

            <a
              href="https://github.com/TejasTalele23"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/tejastalele"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Actual 3D scene */}
          <Scene3D />

          {/* Floating Java code card */}
          <motion.div
            className="floating-card code-card"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="card-top">
              <span className="card-dot"></span>
              <span className="card-dot"></span>
              <span className="card-dot"></span>
              <span className="card-title">developer.java</span>
            </div>

            <div className="code-content">
              <p>
                <span>01</span> <b>class</b> Developer {"{"}
              </p>
              <p>
                <span>02</span> &nbsp; String name =
              </p>
              <p>
                <span>03</span> &nbsp; <em>"Tejas";</em>
              </p>
              <p>
                <span>04</span> &nbsp; String focus =
              </p>
              <p>
                <span>05</span> &nbsp; <em>"Building";</em>
              </p>
              <p>
                <span>06</span> {"}"}
              </p>
            </div>
          </motion.div>

          {/* Floating terminal card */}
          <motion.div
            className="floating-card terminal-card"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <div className="terminal-heading">
              <Terminal size={14} />
              <span>terminal</span>
            </div>

            <p>
              <span className="terminal-symbol">$</span> whoami
            </p>

            <p className="terminal-output">Software Engineer</p>
          </motion.div>

          {/* Floating symbols */}
          <div className="floating-symbol symbol-one">
            <Braces size={25} />
          </div>

          <div className="floating-symbol symbol-two">
            <Code2 size={22} />
          </div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
