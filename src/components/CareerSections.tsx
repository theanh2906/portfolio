import { ChevronDown, GraduationCap, Trophy } from 'lucide-react';
import { experiences, profile, skills } from '../data/profile';

export function CareerSections() {
  return (
    <>
      <section id="experience" className="content-section career-section" aria-labelledby="experience-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The journey</p>
            <h2 id="experience-heading" className="section-title">Experience that ships.</h2>
          </div>
          <p className="section-description">Enterprise modernization, distributed systems and technical ownership.</p>
        </div>
        <div className="career-list">
          {experiences.map(experience => (
            <article className="career-row" key={experience.company}>
              <p className="career-date">{experience.period}</p>
              <div className="career-content">
                <h3>{experience.company}</h3>
                <p className="position">{experience.role}</p>
                <ul className="highlights">
                  {experience.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
                {experience.award && (
                  <p className="award"><Trophy size={16} aria-hidden="true" /><span>{experience.award}</span></p>
                )}
                <details className="experience-details">
                  <summary>More about {experience.shortName}<ChevronDown size={16} aria-hidden="true" /></summary>
                  <div className="details-body">
                    {experience.details.map(detail => (
                      <div className="work-detail" key={detail.title}>
                        <h4>{detail.title}</h4>
                        <ul>{detail.points.map(point => <li key={point}>{point}</li>)}</ul>
                        <p className="tech-line">{detail.stack}</p>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="content-section career-section" aria-labelledby="about-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Behind the work</p>
            <h2 id="about-heading" className="section-title">A little more about me.</h2>
          </div>
        </div>
        <div className="about-layout">
          <p className="about-copy">{profile.summary}</p>
          <div className="toolkit">
            <h3 className="subheading">Technical toolkit</h3>
            <dl className="skills-list">
              {skills.map(skill => (
                <div key={skill.category}><dt>{skill.category}</dt><dd>{skill.items}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="education" className="content-section career-section" aria-labelledby="education-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The foundation</p>
            <h2 id="education-heading" className="section-title">Education.</h2>
          </div>
        </div>
        <div className="education-row">
          <GraduationCap size={25} aria-hidden="true" />
          <div>
            <h3>Bachelor of Computer Engineering</h3>
            <p>International University - Vietnam National University, Ho Chi Minh City</p>
            <p className="muted">Major: Computer Science and Engineering</p>
          </div>
          <span className="education-year">2020</span>
        </div>
      </section>
    </>
  );
}
