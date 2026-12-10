import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InteractiveTerminal from "./components/InteractiveTerminal";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";

const sections = [
  { id: "about", label: "ABOUT", number: "01" },
  { id: "journey", label: "MY JOURNEY", number: "02" },
  { id: "skills", label: "TECH STACK", number: "03" },
  { id: "projects", label: "PROJECTS", number: "04" },
  { id: "contact", label: "CONTACT", number: "05" },
];

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <InteractiveTerminal />

        {sections.map((section) => {
          if (section.id === "journey") {
            return <Journey key={section.id} />;
          }
          if (section.id === "skills") {
            return <Skills key={section.id} />;
          }
          if (section.id === "projects") {
            return <Projects key={section.id} />;
          }
          if (section.id === "contact") {
            return <Contact key={section.id} />;
          }
          if (section.id === "about") {
            return <About key={section.id} />;
          }

          return (
            <section
              key={section.id}
              id={section.id}
              className="placeholder-section container"
            >
              <p className="section-label">SECTION // {section.number}</p>

              <h2>{section.label}</h2>

              <p>Something interesting is being built here.</p>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}

export default App;
