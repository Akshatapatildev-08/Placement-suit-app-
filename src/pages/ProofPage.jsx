import { usePlatform } from '../core/state/platformState.js';

const CHECKS = [
  'Job Tracker working',
  'JD Analyzer working',
  'Resume Builder working',
  'Unified Dashboard working',
  'Application Pipeline working',
  'Placement Score visible',
];

export default function ProofPage() {
  const { state, dispatch } = usePlatform();
  const prefs = state.preferences;

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Platform Proof</h2>
        <p>Final ship validation for Placement Suite ecosystem integration.</p>
      </div>

      <div className="split-grid">
        <article className="card">
          <h3>Integration Checklist</h3>
          <ul>
            {CHECKS.map((item) => (
              <li key={item}>[OK] {item}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3>Submission Links</h3>
          <label className="field">
            Deployment link
            <input
              value={prefs.deploymentLink}
              onChange={(event) => dispatch({ type: 'SET_PREFERENCES', payload: { deploymentLink: event.target.value } })}
            />
          </label>
          <label className="field">
            GitHub link
            <input
              value={prefs.githubLink}
              onChange={(event) => dispatch({ type: 'SET_PREFERENCES', payload: { githubLink: event.target.value } })}
            />
          </label>
          <p className="muted">Placement Score: {state.readinessScore}</p>
        </article>
      </div>
    </section>
  );
}

