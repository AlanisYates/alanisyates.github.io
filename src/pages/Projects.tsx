import { Fragment } from 'react';
import { PROJECT_POSTS } from '../data/projects';

export function Projects() {
  return (
    <section className="page-section" aria-label="Projects">
      <div className="page-header">
        <h1 className="page-title">Projects</h1>
        <span className="page-subtitle">Engineering Log</span>
      </div>

      {PROJECT_POSTS.map((post) => (
        <article className="post" key={post.slug}>
          <div className="post-meta">
            <span>{post.label}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>

          <h2 className="post-title">{post.title}</h2>
          <p className="post-lead">{post.lead}</p>

          {post.pipelineSteps && post.pipelineSteps.length > 0 && (
            <div className="post-diagram">
              {post.mediaCaption && (
                <span className="post-diagram-label">{post.mediaCaption}</span>
              )}
              <div className="pipeline">
                {post.pipelineSteps.map((step, idx) => (
                  <Fragment key={step}>
                    <span className="pipeline-node">{step}</span>
                    {idx < post.pipelineSteps!.length - 1 && (
                      <span className="pipeline-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          )}

          {post.paragraphs.map((p, idx) => (
            <p className="post-body" key={idx}>
              {p.heading && <strong>{p.heading} </strong>}
              {p.body}
            </p>
          ))}

          <div className="post-footer">
            <span className="post-stack">{post.stack.join(' · ')}</span>
            <div className="post-links">
              {post.repoUrl && (
                <a
                  className="post-link"
                  href={post.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Repository ↗
                </a>
              )}
              {post.demoUrl && (
                <a
                  className="post-link"
                  href={post.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
