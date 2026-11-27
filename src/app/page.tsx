const projects = [
  {
    number: "01",
    title: "Your next standout project",
    category: "AI / MACHINE LEARNING",
    description:
      "Replace this starter card with a project you have built. Share the problem, your approach, and the result in a couple of clear sentences.",
    className: "project-art project-art--orbit",
    mark: "01",
  },
  {
    number: "02",
    title: "A useful thing, made well",
    category: "WEB DEVELOPMENT",
    description:
      "Show how you turn an idea into a polished product. Add the stack, a live demo, and a repository link when you are ready.",
    className: "project-art project-art--grid",
    mark: "02",
  },
  {
    number: "03",
    title: "An experiment worth sharing",
    category: "EXPERIMENTS",
    description:
      "A home for the prototypes, research, and side projects that show how you think and what you are learning now.",
    className: "project-art project-art--signal",
    mark: "03",
  },
];

const skills = [
  "Artificial intelligence",
  "Machine learning",
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "UI engineering",
  "Problem solving",
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="wordmark" href="#home" aria-label="Kuwar — home">
          K<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Selected work</a>
          <a href="#journey">Journey</a>
        </nav>
        <a className="header-contact" href="#contact">
          Let&apos;s talk <ArrowIcon diagonal />
        </a>
      </header>

      <section className="hero shell" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> ENGINEERING STUDENT · AI DEVELOPER</div>
          <h1 id="hero-title">Curious by nature.<br /><span>Building what&apos;s next.</span></h1>
          <p className="hero-intro">
            I&apos;m Kuwar Vishwajeet Singh — an engineering student exploring the space between intelligent systems and thoughtful software.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
            <a className="text-link" href="#about">A little about me <span>↓</span></a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract orbital illustration" role="img">
          <div className="visual-grain" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core"><span>K</span></div>
          <span className="visual-coordinate coordinate-top">CURIOUS BY DESIGN<br />BUILT TO EXPLORE</span>
          <span className="visual-coordinate coordinate-bottom">IDEAS IN ORBIT<br />BUILDING IN PROGRESS</span>
          <span className="orbit-point" />
        </div>
        <div className="hero-footnote"><span>ENGINEERING × AI</span><span>SCROLL TO EXPLORE <span className="scroll-line" /></span></div>
      </section>

      <section className="intro-strip" aria-label="Introduction">
        <div className="shell intro-strip-inner">
          <span className="strip-label">THE SHORT VERSION</span>
          <p>Learning deeply. <span>Thinking in systems.</span> Making technology feel a little more human.</p>
          <span className="strip-index">EST. 20<span>—</span></span>
        </div>
      </section>

      <section className="section shell about-section" id="about">
        <div className="section-heading">
          <span className="section-index">01 / ABOUT</span>
          <h2>More than code.<br /><span>A way of thinking.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-lead">I like the moment a complex idea starts to make sense — and the even better moment when it becomes something people can use.</p>
          <p className="body-copy">I&apos;m currently studying engineering and building my foundation in AI, software development, and product thinking. This is where I&apos;ll share the projects, questions, and small discoveries that shape my journey.</p>
          <div className="skill-block">
            <span className="micro-label">CURRENT TOOLKIT</span>
            <div className="skill-list">{skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="shell">
          <div className="work-heading">
            <div>
              <span className="section-index">02 / SELECTED WORK</span>
              <h2>Ideas, in <span>practice.</span></h2>
            </div>
            <p>Three spaces for the work I&apos;m proud of<br />and the experiments that got me there.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={project.className} aria-hidden="true"><span>{project.mark}</span><i /></div>
                <div className="project-meta"><span>{project.category}</span><span>{project.number} / 03</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a className="project-link" href="#contact" aria-label={`Ask me about ${project.title}`}>Project details <ArrowIcon diagonal /></a>
              </article>
            ))}
          </div>
          <p className="placeholder-note">Project cards are starter copy — replace them with your real work, links, and outcomes.</p>
        </div>
      </section>

      <section className="section shell journey-section" id="journey">
        <div className="journey-title">
          <span className="section-index">03 / THE JOURNEY</span>
          <h2>Always a work<br /><span>in progress.</span></h2>
          <p>The best part of the path is staying curious about where it leads.</p>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-year">NOW</span><span className="timeline-dot" />
            <div><h3>Engineering student</h3><p>Add your institution, degree, and current year of study here.</p><span className="timeline-tag">EDUCATION · CURRENT</span></div>
          </article>
          <article className="timeline-item">
            <span className="timeline-year">202_</span><span className="timeline-dot" />
            <div><h3>Exploring AI & software</h3><p>Document a milestone, internship, team project, or learning experience here.</p><span className="timeline-tag">LEARNING · BUILDING</span></div>
          </article>
          <p className="placeholder-note timeline-note">Timeline details are placeholders; update them with your real education and experience.</p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <span className="section-index">04 / YOUR NEXT IDEA</span>
          <h2>Good things start<br />with a <span>conversation.</span></h2>
          <p>Have an interesting problem, a project in mind, or just want to connect? I&apos;d like to hear about it.</p>
          <a className="button button-primary contact-button" href="mailto:hello@example.com">Get in touch <ArrowIcon diagonal /></a>
          <span className="contact-placeholder">Replace hello@example.com with your email address.</span>
        </div>
      </section>

      <footer className="site-footer shell">
        <a className="wordmark" href="#home" aria-label="Back to top">K<span>.</span></a>
        <p>Designed with curiosity.<br /><span>Built one idea at a time.</span></p>
        <span className="copyright">© {new Date().getFullYear()} KUWAR VISHWAJEET SINGH</span>
      </footer>
    </main>
  );
}
