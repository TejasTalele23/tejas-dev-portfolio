
import { useState } from "react";
import "./InteractiveTerminal.css";

const commands = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
  "github",
  "linkedin",
  "clear",
];

function getResponse(command) {
  switch (command) {
    case "help":
      return [
        "Available commands:",
        "about       - Learn about me",
        "skills      - Explore my technical skills",
        "projects    - View my projects",
        "education   - My academic background",
        "contact     - Contact information",
        "github      - Open my GitHub profile",
        "linkedin    - Open my LinkedIn profile",
        "clear       - Clear the terminal",
      ];

    case "about":
      return [
        "Hello! I'm Tejas Talele.",
        "Computer Engineer and aspiring Software Engineer.",
        "Interested in Java development, backend systems,",
        "and building useful software applications.",
      ];

    case "skills":
      return [
        "PROGRAMMING: Java, C++, JavaScript",
        "BACKEND: Advanced Java, JDBC, Web Java",
        "FRONTEND: HTML, CSS, React",
        "DATABASE: SQL, DBMS",
        "TOOLS: Git, GitHub, VS Code",
        "",
        "Always learning and improving!",
      ];

    case "projects":
      return [
        "01. Autism Spectrum Disorder Prediction System",
        "    Streamlit, Flask, Machine Learning, Deep Learning",
        "",
        "More projects coming soon!",
      ];

    case "education":
      return [
        "Bachelor of Engineering - Computer Engineering",
        "University of Mumbai | 2022 - 2026",
        "",
        "PG Certificate Programme in Advanced Computing",
        "C-DAC | Currently pursuing",
      ];

    case "contact":
      return [
        "EMAIL: tejastalele23@gmail.com",
        "GITHUB: github.com/TejasTalele23",
        "LINKEDIN: linkedin.com/in/tejastalele",
      ];

    case "github":
      window.open(
        "https://github.com/TejasTalele23",
        "_blank",
        "noopener,noreferrer"
      );
      return ["Opening GitHub profile..."];

    case "linkedin":
      window.open(
        "https://www.linkedin.com/in/tejastalele",
        "_blank",
        "noopener,noreferrer"
      );
      return ["Opening LinkedIn profile..."];

    default:
      return [
        `Command not found: ${command}`,
        "Type 'help' to see available commands.",
      ];
  }
}

function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      command: null,
      output: [
        "Welcome to TEJAS.DEV terminal!",
        "Interactive developer portfolio terminal.",
        "Type 'help' to explore available commands.",
      ],
    },
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const command = input.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = commands.includes(command)
      ? getResponse(command)
      : getResponse(command);

    setHistory((previous) => [
      ...previous,
      { command, output },
    ]);

    setInput("");
  };

  return (
    <section id="terminal" className="terminal-section container">
      <div className="terminal-section-heading">
        <p className="section-label">INTERACTIVE EXPERIENCE</p>
        <h2>Explore My Terminal<span>.</span></h2>
        <p>
          Curious about my work? Don't just browse. Try a command.
        </p>
      </div>

      <div className="dev-terminal">
        <div className="dev-terminal-header">
          <div className="terminal-window-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span className="terminal-window-title">
            tejas@portfolio: ~
          </span>

          <span className="terminal-window-status">
            ONLINE
          </span>
        </div>

        <div className="dev-terminal-body">
          <div className="terminal-output">
            {history.map((item, index) => (
              <div className="terminal-entry" key={index}>
                {item.command && (
                  <p className="terminal-command">
                    <span>tejas@portfolio</span>
                    <b>~</b> $ {item.command}
                  </p>
                )}

                {item.output.map((line, lineIndex) => (
                  <p className="terminal-response" key={lineIndex}>
                    {line || "\u00A0"}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <form
            className="terminal-input-row"
            onSubmit={handleSubmit}
          >
            <span className="terminal-prompt">
              tejas@portfolio <b>~</b> $
            </span>

            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a command..."
              autoComplete="off"
              spellCheck="false"
              aria-label="Terminal command input"
            />

            <button type="submit" aria-label="Run command">
              RUN
            </button>
          </form>
        </div>

        <div className="terminal-footer">
          <span>UTF-8</span>
          <span>JAVASCRIPT TERMINAL</span>
          <span>TEJAS.DEV</span>
        </div>
      </div>

      <div className="terminal-quick-commands">
        <span>TRY:</span>

        {commands.slice(0, 8).map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => {
              setInput(command);
            }}
          >
            {command}
          </button>
        ))}
      </div>
    </section>
  );
}

export default InteractiveTerminal;
