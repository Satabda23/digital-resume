import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
export default function AboutSection() {
  return (
    <section id="about" className="about-section container section-space">
      <div className="about-heading">
        <span className="eyebrow">Professional Overview</span>
        <h2>
          Connecting Technology <br />
          With Practical Solutions.
        </h2>
      </div>
      <div className="about-copy">
        <p className="large-copy">
          I’m Saptapda, a Full Stack Developer based in Guwahati, Assam,
          specializing in web and mobile application development.
        </p>
        <p>{data.personal.summary}</p>
      </div>
    </section>
  );
}
