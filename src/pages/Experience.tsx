import { CORE_STACK, EDUCATION, EXPERIENCE } from '../data/experience';

export function Experience() {
  const stackDelay = 0.08 + EXPERIENCE.length * 0.08;
  const eduDelay = stackDelay + 0.08;

  return (
    <section className="page-section" aria-label="Experience">
      <div className="page-header job-fade" style={{ animationDelay: '0.02s' }}>
        <h1 className="page-title">Experience</h1>
      </div>

      <div className="timeline">
        {EXPERIENCE.map((item, idx) => (
          <article
            className="timeline-item job-fade"
            style={{ animationDelay: `${0.08 + idx * 0.08}s` }}
            key={`${item.company}-${item.dates}`}
          >
            <div className="timeline-date">
              <span>{item.dates}</span>
              <span className="timeline-loc">{item.location}</span>
            </div>

            <div>
              <h2 className="timeline-company">{item.company}</h2>

              {item.progression ? (
                <ol className="progression" aria-label={`${item.company} role progression`}>
                  {item.progression.map((step) => (
                    <li
                      className={`progression-step${step.current ? ' is-current' : ''}`}
                      key={step.title}
                    >
                      <span className="progression-title">{step.title}</span>
                      <span className="progression-dates">{step.dates}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="timeline-role">{item.role}</p>
              )}

              <p className="timeline-summary">{item.summary}</p>
              <p className="timeline-stack">{item.stack.join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="section-block job-fade" style={{ animationDelay: `${stackDelay}s` }}>
        <div className="section-label">Core Stack</div>
        <div className="skills-grid">
          {CORE_STACK.map((group) => (
            <div className="skill-group" key={group.category}>
              <h3 className="skill-category">{group.category}</h3>
              <p className="skill-items">{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-block job-fade" style={{ animationDelay: `${eduDelay}s` }}>
        <div className="section-label">Education</div>
        <div className="edu-list">
          {EDUCATION.map((edu) => (
            <div className="edu-entry" key={edu.school}>
              <strong>{edu.school}</strong> — {edu.program}{' '}
              <span className="edu-dates">({edu.dates})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
