import { usePlatform } from '../core/state/platformState.js';
import { Link } from 'react-router-dom';

const STAGES = [
  'Saved',
  'Applied',
  'Interview Scheduled',
  'Interview Completed',
  'Offer',
  'Rejected',
];

export default function ApplicationsPage() {
  const { state, dispatch } = usePlatform();
  const stageClass = (stage) => `badge badge--${String(stage).toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Application Pipeline</h2>
        <p>Move each job through deterministic stages that update placement readiness.</p>
      </div>

      {state.applications.length === 0 ? (
        <article className="card">
          <p className="muted">No applications yet. Save jobs from the Jobs page to begin the pipeline.</p>
          <div className="row">
            <Link className="btn" to="/jobs">Go to Jobs</Link>
          </div>
        </article>
      ) : (
        <div className="stack">
          {state.applications.map((app) => (
            <article className="card" key={app.id}>
              <div className="between">
                <h3>{app.jobTitle}</h3>
                <span className={stageClass(app.stage)}>{app.stage}</span>
              </div>
              <p>{app.company}</p>
              <label className="field">
                Stage
                <select
                  value={app.stage}
                  onChange={(event) =>
                    dispatch({
                      type: 'UPDATE_APPLICATION_STAGE',
                      payload: { id: app.id, stage: event.target.value },
                    })}
                >
                  {STAGES.map((stage) => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>
              </label>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
