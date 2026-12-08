import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="container section-space experience-section"
    >
      <h2>Experience & foundations.</h2>
      {data.experiences.map((e) => (
        <article key={e.id} className="experience-row">
          <div className="experience-date">
            <p>{e.period}</p>
            <span>{e.location}</span>
          </div>
          <div>
            <h3>{e.company}</h3>
            <p className="experience-role">{e.role}</p>
            <p>{e.summary}</p>
            <details>
              <summary>Responsibilities & technologies</summary>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="tech-line">{e.techUsed.join(" / ")}</p>
            </details>
          </div>
        </article>
      ))}
      <div className="education-row">
        <span>Education</span>
        <div>
          <h3>{data.education.degree}</h3>
          <p>
            {data.education.institution} · {data.education.location} ·{" "}
            {data.education.graduationDate}
          </p>
          <p>{data.education.details}</p>
        </div>
      </div>
    </section>
  );
}
