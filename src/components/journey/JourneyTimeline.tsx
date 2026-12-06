type Milestone = {
  year: string;
  title: string;
  detail: string;
  tag: string;
  kind: "education" | "project" | "internship" | "community";
  highlight?: boolean;
};

const academics: Milestone[] = [
  {
    year: "MAY 2025 — APR 2029",
    title: "IIT Madras · BS in Data Science",
    detail: "Pursuing a Bachelor of Science in Data Science alongside my B.Tech.",
    tag: "IIT MADRAS · DATA SCIENCE",
    kind: "education",
  },
  {
    year: "2025 — 2029",
    title: "B.Tech in Computer Science",
    detail: "Studying Computer Science at Galgotias College of Engineering and Technology.",
    tag: "GALGOTIAS COLLEGE · B.TECH",
    kind: "education",
  },
  {
    year: "2024",
    title: "Class XII district ranker",
    detail: "Graduated with 94% in Maharajganj, Uttar Pradesh.",
    tag: "ACADEMICS · 94%",
    kind: "education",
  },
];

const experience: Milestone[] = [
  {
    year: "AUG 2026 — PRESENT",
    title: "President, Aryabytes",
    detail: "Serving as President of Aryabytes since August 2026. Built and maintain the Aryabytes archive.",
    tag: "PRESIDENT · COMMUNITY LEADERSHIP",
    kind: "community",
    highlight: true,
  },
  {
    year: "2026 — 2027",
    title: "Technical Coordinator, Rotaract",
    detail: "Maintain the Rotaract website, keep its content and pages up to date, and support ongoing website improvements.",
    tag: "WEBSITE · MAINTENANCE",
    kind: "community",
  },
  {
    year: "NOV 2026",
    title: "Mini Job Search API",
    detail: "Deployed a semantic search API for 120 job listings, with cosine-similarity ranking, SQLite storage, Docker, and tests.",
    tag: "FASTAPI · SEARCH",
    kind: "project",
  },
  {
    year: "JUN 2026 — NOW",
    title: "PoshanFlow · SIH 2026 finalist",
    detail: "Team Leader for an agriculture-focused food-supply platform. Also completed the Aspire Institute Leadership Program and qualified in Google The Big Code among 15,000+ participants.",
    tag: "SMART INDIA HACKATHON · AGRICULTURE",
    kind: "project",
  },
  {
    year: "APR — JUL 2026",
    title: "Full-stack internship at Uptoskills",
    detail: "Shipped MERN features, connected React components to REST APIs, and worked through code review and GitHub pull requests.",
    tag: "ENGINEERING · TEAMWORK",
    kind: "internship",
  },
];

function TimelineRow({ milestones, label }: { milestones: Milestone[]; label: string }) {
  return (
    <div className="timeline" role="list" aria-label={`${label}, newest to oldest`} tabIndex={0}>
      <div className="timeline-track" aria-hidden="true" />
      {milestones.map((milestone) => (
        <article className={`timeline-item timeline-item-${milestone.kind}${milestone.highlight ? " timeline-item-highlight" : ""}`} key={`${milestone.year}-${milestone.title}`} role="listitem">
          <span className="timeline-year">{milestone.year}</span>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="timeline-card">
            <span className="timeline-kind">{milestone.kind === "education" ? "EDUCATION" : milestone.kind.toUpperCase()}</span>
            <h4>{milestone.title}</h4>
            <p>{milestone.detail}</p>
            <span className="timeline-tag">{milestone.tag}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function JourneyTimeline() {
  return (
    <div className="journey-timelines">
      <section className="journey-row" aria-labelledby="journey-academics-title">
        <h3 className="journey-row-title" id="journey-academics-title">Academics</h3>
        <TimelineRow milestones={academics} label="Academic milestones" />
      </section>
      <section className="journey-row" aria-labelledby="journey-experience-title">
        <h3 className="journey-row-title" id="journey-experience-title">Experiences &amp; Projects</h3>
        <TimelineRow milestones={experience} label="Projects and experience" />
      </section>
    </div>
  );
}
