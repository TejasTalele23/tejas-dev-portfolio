import { motion } from "framer-motion";
import {
  Code2,
  Coffee,
  Database,
  Globe,
  Server,
  BrainCircuit,
  GitBranch,
  Terminal,
  Layers,
} from "lucide-react";
import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Programming languages and development fundamentals",
    icon: Code2,
    skills: ["Java", "C++", "C#", "JavaScript", "TypeScript"],
  },
  {
    number: "02",
    title: "Core Java",
    description: "Object-oriented and modern Java programming",
    icon: Coffee,
    skills: [
      "OOP",
      "Collections Framework",
      "Exception Handling",
      "Generics",
      "File Handling",
      "Multithreading",
      "Lambda Expressions",
      "Stream API",
      "Java 8+",
    ],
  },
  {
    number: "03",
    title: "Advanced Java & Web Java",
    description: "Java-based web and database application development",
    icon: Server,
    skills: [
      "JDBC",
      "Servlets",
      "JSP",
      "JSTL",
      "MVC Architecture",
      "DAO Pattern",
      "Hibernate",
      "JPA",
      "Spring Framework",
      "Spring Boot",
      "Spring MVC",
      "REST APIs",
      "Apache Tomcat",
    ],
  },
  {
    number: "04",
    title: "Data Structures & Algorithms",
    description: "Problem solving and algorithmic thinking",
    icon: BrainCircuit,
    skills: [
      "Arrays",
      "Linked Lists",
      "Stacks",
      "Queues",
      "Trees",
      "Graphs",
      "Hashing",
      "Sorting",
      "Searching",
      "BFS / DFS",
      "Graph Algorithms",
    ],
  },
  {
    number: "05",
    title: "Database Technologies",
    description: "Database design, querying and management",
    icon: Database,
    skills: [
      "SQL",
      "MySQL",
      "DBMS",
      "Joins",
      "Subqueries",
      "Normalization",
      "Transactions",
      "Database Design",
    ],
  },
  {
    number: "06",
    title: "Frontend Development",
    description: "Modern and responsive web interfaces",
    icon: Globe,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "DOM",
      "React",
      "React Hooks",
      "React Router",
      "Tailwind CSS",
      "TypeScript",
    ],
  },
  {
    number: "07",
    title: "Backend & .NET Development",
    description: "Server-side programming and web technologies",
    icon: Layers,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JSON",
      ".NET",
      "ASP.NET",
      "ADO.NET",
    ],
  },
  {
    number: "08",
    title: "Computer Science Fundamentals",
    description: "Foundational concepts for software engineering",
    icon: BrainCircuit,
    skills: [
      "Operating Systems",
      "Process Management",
      "Memory Management",
      "Computer Networks",
      "HTTP / HTTPS",
      "DNS",
      "SDLC",
      "Software Development Methodologies",
    ],
  },
  {
    number: "09",
    title: "Developer Tools & Platforms",
    description: "Development environments and tools",
    icon: GitBranch,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Eclipse",
      "IntelliJ IDEA",
      "Apache Tomcat",
      "Postman",
      "Maven",
      "Power BI",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section container">
      <motion.div
        className="skills-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">MY TECH STACK</p>

        <h2>
          Technologies I <span>Work With.</span>
        </h2>

        <p>
          A collection of programming languages, frameworks, concepts and tools
          I've learned and practiced through my Computer Engineering and C-DAC
          journey.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.1,
              }}
            >
              <div className="skill-card-top">
                <span className="skill-number">{group.number}</span>

                <div className="skill-icon">
                  <Icon size={23} strokeWidth={1.6} />
                </div>
              </div>

              <h3>{group.title}</h3>

              <p className="skill-card-description">{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="skill-card-line"></div>
            </motion.article>
          );
        })}
      </div>

      <div className="skills-note">
        <span className="skills-note-indicator"></span>
        <p>
          Continuously learning, practicing and improving my software
          engineering skills.
        </p>
      </div>
    </section>
  );
}

export default Skills;
