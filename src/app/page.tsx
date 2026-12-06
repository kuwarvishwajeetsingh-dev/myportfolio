import InteractiveHero from "@/components/hero/InteractiveHero";
import JourneyTimeline from "@/components/journey/JourneyTimeline";
const projects = [
  {
    number: "01",
    title: "Mini Job Search",
    category: "FASTAPI · SEMANTIC SEARCH",
    period: "NOV 2026",
    description: "Built and deployed a FastAPI service that embeds 120 synthetic job listings and ranks matches by cosine similarity. Added SQLite storage, an evaluation script, pytest coverage, and Docker packaging.",
    imageUrl: "/projects/mini-job-search.svg",
    demoUrl: "https://mini-job-search.onrender.com/docs",
    repoUrl: "https://github.com/kuwarvishwajeetsingh-dev/mini-job-search",
    className: "project-art project-art--orbit",
    mark: "01",
  },
  {
    number: "02",
    title: "PoshanFlow",
    category: "SIH FINALIST · AGRICULTURE",
    period: "JUN 2026 — NOW",
    description: "As Team Leader, designed the system architecture and UI for a farm-sourcing and food-supply platform. Integrating AI data-entry automation and an email API for notifications.",
    imageUrl: "/projects/poshanflow.svg",
    demoUrl: "https://poshan.ai.kuwars.tech/",
    repoUrl: "",
    className: "project-art project-art--grid",
    mark: "02",
  },
  {
    number: "03",
    title: "Aryabytes Archive",
    category: "WEB · COMMUNITY",
    period: "NOV 2025 — NOW",
    description: "Built and maintain the public digital archive documenting Aryabytes club projects and activity history.",
    imageUrl: "/projects/aryabytes-archive.svg",
    demoUrl: "https://aryabytes.website.kuwars.tech",
    repoUrl: "",
    className: "project-art project-art--signal",
    mark: "03",
  },
  {
    number: "04",
    title: "Abhilekh",
    category: "CAMPUS · DIRECTORY",
    period: "MAR 2026",
    description: "Created a campus directory and record-keeping platform for student and club information.",
    imageUrl: "/projects/abhilekh.svg",
    demoUrl: "",
    repoUrl: "",
    className: "project-art project-art--orbit",
    mark: "04",
  },
  {
    number: "05",
    title: "Bank Ledger System",
    category: "C++ · OBJECT-ORIENTED DESIGN",
    period: "WINTER 2025",
    description: "Built a C++ ledger with user authentication and transaction tracking using object-oriented design and a planned database schema.",
    imageUrl: "/projects/bank-ledger.svg",
    demoUrl: "",
    repoUrl: "",
    className: "project-art project-art--grid",
    mark: "05",
  },
];

const skills = [
  "Python",
  "JavaScript",
  "Java",
  "C++",
  "React",
  "Node.js",
  "Express",
  "FastAPI",
  "MongoDB",
  "SQLite",
  "REST APIs",
  "Semantic search",
  "Docker",
  "Pytest",
  "Linux",
  "Data structures & algorithms",
  "Object-oriented programming",
  "Git & GitHub",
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
      <InteractiveHero />
      <section className="intro-strip" aria-label="Introduction">
        <div className="shell intro-strip-inner">
          <span className="strip-label">THE SHORT VERSION</span>
          <p>Computer science and data science. <span>Full-stack products.</span> AI that solves real workflow problems.</p>
          <span className="strip-index">SIH <span>2026 FINALIST</span></span>
        </div>
      </section>

      <section className="section shell about-section" id="about">
        <div className="section-heading">
          <span className="section-index">01 / ABOUT</span>
          <h2>More than code.<br /><span>A way of thinking.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-lead">I&apos;m a second-year B.Tech Computer Science student at Galgotias College of Engineering and Technology and a BS Data Science student at IIT Madras.</p>
          <p className="body-copy">I build full-stack products and AI-backed tools, from a semantic job-search API to a food-supply platform. After a full-stack internship at Uptoskills, I continue to lead club operations and maintain tools used by student communities.</p>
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
            <p>Products, experiments, and team projects built across web, AI, and data.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div
                  className={`${project.className}${project.imageUrl ? " project-art--image" : ""}`}
                  aria-hidden="true"
                  style={project.imageUrl ? { backgroundImage: `url(${project.imageUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
                >{project.imageUrl ? null : <><span>{project.mark}</span><i /></>}</div>
                <div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {(project.demoUrl || project.repoUrl) && (
                  <div className="project-links">
                    {project.demoUrl && <a className="project-link" href={project.demoUrl} target="_blank" rel="noreferrer">Live project <ArrowIcon diagonal /></a>}
                    {project.repoUrl && <a className="project-link project-link-secondary" href={project.repoUrl} target="_blank" rel="noreferrer">Source code <ArrowIcon diagonal /></a>}
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="placeholder-note">Project-specific cover illustrations are included. Replace them with screenshots by swapping each project&apos;s <code>imageUrl</code> in the projects list.</p>
        </div>
      </section>

      <section className="section shell journey-section" id="journey">
        <div className="journey-title">
          <span className="section-index">03 / THE JOURNEY</span>
          <h2>Always a work<br /><span>in progress.</span></h2>
          <p>Explore my academics, projects, and experience in two rows, from newest to oldest.</p>
        </div>
        <JourneyTimeline />
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <span className="section-index">04 / CATCH UP</span>
          <p className="contact-kicker">A good idea can start anywhere.</p>
          <h2>Have a thought?<br /><span>Let&apos;s catch up.</span></h2>
          <p>Share a project, ask a question, or just say hello. I&apos;m always happy to meet curious people and hear what they&apos;re building.</p>
          <a className="button button-primary contact-button" href="mailto:kuwarvishwajeetsingh@gmail.com">Start a conversation <ArrowIcon diagonal /></a>
        </div>
      </section>

      <footer className="site-footer"><p className="minimal-footer shell">Kuwar Vishwajeet Singh</p></footer>
    </main>
  );
}
