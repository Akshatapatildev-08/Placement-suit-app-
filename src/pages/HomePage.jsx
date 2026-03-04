import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="page-section">
      <div className="hero-card">
        <p className="eyebrow">Unified Pipeline</p>
        <h2>Job -&gt; JD Analysis -&gt; Resume Optimization -&gt; Application Tracking -&gt; Readiness Growth</h2>
        <p>
          Placement Suite connects the full student placement flow into one deterministic platform with one state,
          one score, and one dashboard.
        </p>
        <div className="row">
          <Link className="btn" to="/jobs">Start with Jobs</Link>
          <Link className="btn btn--ghost" to="/dashboard">Open Dashboard</Link>
        </div>
      </div>

      <div className="grid">
        <article className="card">
          <h3>1. Discover Jobs</h3>
          <p className="muted">Track high-match openings and save promising roles into your application pipeline.</p>
        </article>
        <article className="card">
          <h3>2. Analyze JD</h3>
          <p className="muted">Extract required skills and map interview rounds with deterministic readiness checks.</p>
        </article>
        <article className="card">
          <h3>3. Optimize Resume</h3>
          <p className="muted">Update resume content based on missing skill alignment and ATS scoring insights.</p>
        </article>
        <article className="card">
          <h3>4. Track Progress</h3>
          <p className="muted">Move applications by stage and monitor one unified placement readiness score.</p>
        </article>
      </div>
    </section>
  );
}
