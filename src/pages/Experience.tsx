import { EDUCATION, EXPERIENCE } from '../data/experience';

export function Experience() {
  return (
    <section className="page-section" aria-label="Experience">
      <div className="page-header">
        <h1 className="page-title">Experience</h1>
      </div>

      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <article className="timeline-item" key={`${item.company}-${item.dates}`}>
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
            </div>
          </article>
        ))}
      </div>

      <div className="edu-block">
        <div className="edu-label">Education</div>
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
