import { projects } from '../data.js'

export default function Projects() {
  return (
    <section className="section" id="projects" data-screen-label="Projects">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Recent Jobs</span>
          <h2 className="h2" style={{ marginTop: 16 }}>On The Tools</h2>
          <p className="lead">
            A few of the jobs we've wrapped recently: homes, businesses and industrial sites across Cape Town and the Eastern Cape.
          </p>
        </div>
        <div className="proj-grid" id="projGrid">
          {projects.map((p, i) => (
            <article className="proj reveal" data-delay={(i % 2) + 1} key={p.title}>
              {/* The body copy already describes the job and where it was, which
                  is exactly what image search wants — better than repeating the
                  heading, which sits right next to the photo anyway. Every one
                  of these is below the fold, so none of them should block the
                  first paint. */}
              <img
                className="photo"
                src={p.img}
                alt={`${p.title} — ${p.body}`}
                loading="lazy"
                decoding="async"
              />
              <div className="proj__overlay">
                <span className="proj__tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
