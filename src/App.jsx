import { useEffect, useState } from "react";


import {
  SiPython,
  SiCplusplus,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiDocker,
  SiGit,
  SiGithub,
  SiKeras,
  SiStreamlit,
  SiOpencv,
  SiReact,
  SiFastapi,
  SiOpenai,
  SiHuggingface,
  SiJupyter,
  SiMysql,
} from "react-icons/si";
import {
  FaBrain,
  FaDatabase,
  FaCloud,
  FaCode,
  FaChartLine,
} from "react-icons/fa";

const profile = {
  name: "Siddharth Shetty",
  brand: "SID // AI GRID",
  title: "AI Developer | Generative AI Enthusiast | LLM Practitioner",
  location: "Cottbus, Germany",
  email: "siddharth.shetty109@gmail.com",
  github: "https://github.com/sid7shetty",
  linkedin: "https://www.linkedin.com/in/sid7shetty/",
  portfolio: "https://sid7shetty.github.io/",
  cv: "/Siddharth_Shetty_CV.pdf",
};

const navItems = [
  { label: "GRID", id: "home" },
  { label: "IDENTITY", id: "about" },
  { label: "ARSENAL", id: "skills" },
  { label: "MISSIONS", id: "projects" },
  { label: "TRANSMIT", id: "contact" },
];

const skills = [
  { name: "Python", Icon: SiPython },
  { name: "C++", Icon: SiCplusplus },
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "Scikit-learn", Icon: SiScikitlearn },
  { name: "Pandas", Icon: SiPandas },
  { name: "NumPy", Icon: SiNumpy },
  { name: "SQL", Icon: FaDatabase },
  { name: "MySQL", Icon: SiMysql },
  { name: "Git", Icon: SiGit },
  { name: "GitHub", Icon: SiGithub },
  { name: "Docker", Icon: SiDocker },
  { name: "OpenCV", Icon: SiOpencv },
  { name: "React", Icon: SiReact },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "Keras", Icon: SiKeras },
  { name: "Streamlit", Icon: SiStreamlit },
  { name: "Jupyter", Icon: SiJupyter },
  { name: "AWS", Icon: FaCloud },
  { name: "MATLAB", Icon: FaCode },
  { name: "Matplotlib", Icon: FaChartLine },
  { name: "Seaborn", Icon: FaChartLine },
  { name: "OpenAI", Icon: SiOpenai },
  { name: "Hugging Face", Icon: SiHuggingface },
  { name: "LLMs", Icon: FaBrain },
  { name: "NLP", Icon: FaBrain },
  { name: "LangChain", Icon: FaBrain },
];

const projects = [
  {
    title: "LLMs & GenAI Apps",
    description:
      "Built GenAI applications using OpenAI API, LangChain, and Hugging Face Transformers for text generation, summarization, and document chatbot workflows.",
    stack: ["OpenAI API", "LangChain", "Hugging Face", "LLMs"],
    github: "https://github.com/sid7shetty/chatbot-customer-support",
    demo: profile.portfolio,
  },
  {
    title: "ML Chord Recognition",
    description:
      "Deep learning system for recognizing musical chords from audio files by generating spectrograms and training a CNN-RNN based classification pipeline.",
    stack: ["Python", "CNN-RNN", "Spectrograms", "Audio ML"],
    github: "https://github.com/sid7shetty/ML_Chord_recognition",
    demo: "https://github.com/sid7shetty/ML_Chord_recognition",
  },
  {
    title: "Explainable AI",
    description:
      "Predicted cardiovascular health metrics and visualized feature importance to explain model behavior using interpretable machine learning methods.",
    stack: ["Python", "XAI", "ML", "Data Science"],
    github: "https://github.com/sid7shetty/Explainable_AI",
    demo: "https://github.com/sid7shetty/Explainable_AI",
  },
  {
    title: "Fake News Detection",
    description:
      "Text classification project using SVM, Naive Bayes, Logistic Regression, and Random Forest to separate fake news from real news.",
    stack: ["Python", "NLP", "SVM", "Random Forest"],
    github: "https://github.com/sid7shetty/Fake-News-Detection-using-ML",
    demo: "https://github.com/sid7shetty/Fake-News-Detection-using-ML",
  },
  {
    title: "Information Retrieval",
    description:
      "Designed and evaluated NLP-based search and document ranking methods for information retrieval workflows.",
    stack: ["Python", "NLP", "Search", "Ranking"],
    github: "https://github.com/sid7shetty/Information-Retrieval",
    demo: "https://github.com/sid7shetty/Information-Retrieval",
  },
  {
    title: "Portfolio Website",
    description:
      "Responsive personal portfolio project showcasing AI/ML skills, projects, certifications, and developer profile.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    github: profile.github,
    demo: profile.portfolio,
  },
];

const certificates = [
  "Google Python Certificate",
  "Certified Ethical Hacker",
  "Generative AI with LLMs - DeepLearning.AI",
  "British Airways Data Science Job Simulation - Forage",
  "Electronic Arts Software Engineering Job Simulation - Forage",
];

function App() {
  const [transitioning, setTransitioning] = useState(false);
  const [targetName, setTargetName] = useState("GRID");
  const [soundOn, setSoundOn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
  const sections = navItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      root: null,
      threshold: 0.45,
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => {
    sections.forEach((section) => observer.unobserve(section));
  };
}, []);

  const playCyberSound = () => {
    if (!soundOn) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const audioContext = new AudioContext();

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(180, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        680,
        audioContext.currentTime + 0.18
      );

      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, audioContext.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.35);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.35);
    } catch {
      return;
    }
  };

  const handleNavigation = (event, sectionId, label) => {
    event.preventDefault();

    setTargetName(label);
    setTransitioning(true);
    setMobileMenuOpen(false);
    playCyberSound();

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 650);

    setTimeout(() => {
      setTransitioning(false);
    }, 1200);
  };

  return (
    <div className="app-shell">
      <div className={`transition-overlay ${transitioning ? "is-active" : ""}`}>
        <div className="transition-topline" />
        <div className="light-cycle">
          <div className="bike-body" />
          <div className="bike-wheel bike-wheel-left" />
          <div className="bike-wheel bike-wheel-right" />
        </div>
        <div className="neon-trail" />
        <div className="transition-label">
          LOADING MODULE: <span>{targetName}</span>
        </div>
      </div>

      <nav className="navbar">
  <a
    href="#home"
    className="brand"
    onClick={(event) => handleNavigation(event, "home", "GRID")}
  >
    {profile.brand}
  </a>

  <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
    {navItems.map((item) => (
      <a
  key={item.id}
  href={`#${item.id}`}
  className={activeSection === item.id ? "active-nav-link" : ""}
  onClick={(event) => handleNavigation(event, item.id, item.label)}
>
  {item.label}
</a>
    ))}
  </div>

  <div className="nav-actions">
    <button className="sound-button" onClick={() => setSoundOn(!soundOn)}>
      SOUND: {soundOn ? "ON" : "OFF"}
    </button>

    <button
      className="menu-button"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
    >
      {mobileMenuOpen ? "CLOSE" : "MENU"}
    </button>
  </div>
</nav>

      <main>
        <section id="home" className="section hero-section">
          <div className="hero-content">
            <div className="status-pill">
              MASTER&apos;S AI STUDENT • BTU COTTBUS • OPEN TO AI/ML ROLES
            </div>

            <h1>
              {profile.name}
              <br />
              AI / ML ENGINEER
            </h1>

            <p className="hero-description">
              {profile.title}. Building intelligent systems across Machine Learning,
              Deep Learning, Generative AI, LLMs, NLP, and Computer Vision.
            </p>

            <div className="hero-buttons">
              <a
                href="#projects"
                onClick={(event) => handleNavigation(event, "projects", "MISSIONS")}
                className="primary-button"
              >
                VIEW MISSIONS
              </a>

              <a href={profile.cv} download className="secondary-button">
                EXTRACT CV
              </a>

              <a
                href="#contact"
                onClick={(event) => handleNavigation(event, "contact", "TRANSMIT")}
                className="primary-button"
              >
                TRANSMIT
              </a>
            </div>

            <div className="stats-grid">
              <div>
                <strong>24</strong>
                <span>GitHub Repos</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>Master&apos;s Focus</span>
              </div>
              <div>
                <strong>GenAI</strong>
                <span>Core Direction</span>
              </div>
            </div>
          </div>
<div className="hero-visual">
  <div className="ai-core">
    <div className="orbit orbit-one" />
    <div className="orbit orbit-two" />
    <div className="core-dot" />
  </div>

  <div className="visual-card">
    <p>REALTIME SIGNAL</p>
    <h2>GENAI PROFILE ONLINE</h2>
    <span>Cottbus, Germany • GitHub: sid7shetty • CSS core active</span>
  </div>
</div>
        </section>

        <section id="about" className="section content-section">
          <div className="section-heading">
            <span>01</span>
            <h2>IDENTITY</h2>
          </div>

          <div className="two-column">
            <div className="glass-card large-card">
              <h3>Master&apos;s student in Artificial Intelligence at BTU Cottbus.</h3>
              <p>
                I am focused on AI development, Generative AI, LLMs, Machine Learning,
                Deep Learning, Data Science, NLP, Computer Vision, and Explainable AI.
                My goal is to build practical AI systems that look polished and solve
                real problems, because apparently recruiters do not hire “vibes” alone.
              </p>
            </div>

            <div className="glass-card">
              <ul className="identity-list">
                <li>AI Developer with strong Generative AI and LLM interest</li>
                <li>Experienced in Machine Learning, Deep Learning, and Data Science</li>
                <li>Currently focused on Explainable ML and Image Processing</li>
                <li>Building portfolio projects for AI/ML internships and working student roles</li>
                <li>Based in {profile.location}</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section content-section">
          <div className="section-heading">
            <span>02</span>
            <h2>ARSENAL</h2>
          </div>

          <div className="skills-grid logo-skills-grid">
  {skills.map(({ name, Icon }) => (
    <div key={name} className="skill-card logo-skill-card">
      <div className="skill-logo">
        <Icon />
      </div>
      <span className="skill-name">{name}</span>
    </div>
  ))}
</div>

          <div className="glass-card" style={{ marginTop: "28px" }}>
            <h3 style={{ color: "#00eaff", marginBottom: "18px" }}>
              CERTIFICATION SIGNALS
            </h3>

            <ul className="identity-list">
              {certificates.map((certificate) => (
                <li key={certificate}>{certificate}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="section content-section">
          <div className="section-heading">
            <span>03</span>
            <h2>MISSIONS</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-top">
                  <span>TERMINAL BUILD</span>
                  <span>ONLINE</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="stack-row">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GITHUB
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    DEMO
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section content-section contact-section">
          <div className="section-heading">
            <span>04</span>
            <h2>TRANSMIT</h2>
          </div>

          <div className="contact-panel">
            <div>
              <h3>Open to AI/ML internships and working student roles in Germany.</h3>
              <p>
                I am looking for opportunities in AI development, Machine Learning,
                Generative AI, LLM applications, NLP, Data Science, and Computer Vision.
                Send signal if your team needs someone who can build, learn fast, and
                not cry when Python dependency conflicts start acting possessed.
              </p>
            </div>

            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <span>EMAIL</span>
                {profile.email}
              </a>

              <a href={profile.github} target="_blank" rel="noreferrer">
                <span>GITHUB</span>
                github.com/sid7shetty
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span>LINKEDIN</span>
                linkedin.com/in/sid7shetty
              </a>

              <a href={profile.portfolio} target="_blank" rel="noreferrer">
                <span>PORTFOLIO</span>
                sid7shetty.github.io
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;