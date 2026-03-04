import { Link, useNavigate } from 'react-router-dom';
import { usePlatform } from '../core/state/platformState.js';

export default function JobsPage() {
  const { state, dispatch } = usePlatform();
  const navigate = useNavigate();

  function handleSave(job) {
    dispatch({ type: 'SAVE_JOB', payload: job });
  }

  function handleAnalyze(job) {
    dispatch({ type: 'SET_SELECTED_JOB', payload: job.id });
    navigate('/analyze');
  }

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Job Intelligence Engine</h2>
        <p>Track daily high-match jobs and push them into analysis and applications.</p>
      </div>

      <div className="grid">
        {state.jobMatches.map((job) => (
          <article key={job.id} className="card job-card">
            <div className="between">
              <h3>{job.title}</h3>
              <span className="badge">{job.matchScore}% Match</span>
            </div>
            <p>{job.company} - {job.location} - {job.mode}</p>
            <p className="muted">Source: {job.source} - Posted {job.postedDaysAgo} day(s) ago - {job.salaryRange}</p>
            <p className="muted job-description">{job.jdText}</p>
            <div className="row">
              <button type="button" className="btn" onClick={() => handleSave(job)}>
                Save Job
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => handleAnalyze(job)}>
                Analyze JD
              </button>
            </div>
          </article>
        ))}
      </div>

      <p className="muted">
        Saved jobs become applications automatically. Continue to <Link to="/applications">Applications</Link>.
      </p>
    </section>
  );
}


