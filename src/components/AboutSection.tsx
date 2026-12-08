import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
export default function AboutSection() {
  return (
    <section id="about" className="about-section container section-space">
      <div className="about-heading">
        <span className="eyebrow">A little context</span>
        <h2>
          Software meets <br />
          the real world.
        </h2>
      </div>
      <div className="about-copy">
        <p className="large-copy">
          I’m Saptapda, a full stack developer based in Guwahati, Assam. My work
          connects thoughtful interfaces with the systems behind them.
        </p>
        <p>{data.personal.summary}</p>
        <div className="impact-pair">
          {data.highlights.slice(0, 2).map((h) => (
            <div key={h.metric}>
              <strong>{h.metric}</strong>
              <span>{h.label}</span>
              <p>{h.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
