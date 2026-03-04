import { usePlatform } from '../core/state/platformState.js';
import { Link } from 'react-router-dom';
import {
  selectApplicationPipeline,
  selectLatestAnalysis,
  selectNextAction,
  selectNotifications,
  selectResumeScore,
  selectWeakSkillAlert,
} from '../core/selectors.js';

function DashboardCard({ title, children }) {
  return (
    <article className="card dashboard-card">
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export default function DashboardPage() {
  const { state } = usePlatform();
  const resumeScore = selectResumeScore(state);
  const latestAnalysis = selectLatestAnalysis(state);
  const pipeline = selectApplicationPipeline(state);
  const weakSkillAlert = selectWeakSkillAlert(state);
  const nextAction = selectNextAction(state);
  const notifications = selectNotifications(state);
  const topJobs = state.jobMatches.slice(0, 5);

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Unified Dashboard</h2>
        <p>One control center for jobs, JD readiness, resume quality, and application momentum.</p>
      </div>

      <div className="metric-strip">
        <div className="metric"><span>Placement Score</span><strong>{state.readinessScore}</strong></div>
        <div className="metric"><span>Resume ATS</span><strong>{resumeScore}</strong></div>
        <div className="metric"><span>JD Readiness</span><strong>{latestAnalysis?.alignmentScore ?? 0}</strong></div>
      </div>

      <div className="row">
        <Link className="btn" to="/jobs">Find Jobs</Link>
        <Link className="btn btn--ghost" to="/analyze">Analyze JD</Link>
        <Link className="btn btn--ghost" to="/resume">Improve Resume</Link>
      </div>

      <div className="split-grid">
        <DashboardCard title="Daily Job Matches (Top 5)">
          <ul>
            {topJobs.map((job) => (
              <li key={job.id}>{job.title} - {job.company} ({job.matchScore}%)</li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Applications Pipeline">
          <ul>
            <li>Saved: {pipeline.Saved}</li>
            <li>Applied: {pipeline.Applied}</li>
            <li>Interview: {pipeline['Interview Scheduled'] + pipeline['Interview Completed']}</li>
            <li>Offer: {pipeline.Offer}</li>
            <li>Total: {state.applications.length}</li>
          </ul>
        </DashboardCard>

        <DashboardCard title="Weak Skill Alert">
          <p>{weakSkillAlert || 'No weak skill alert in latest analysis.'}</p>
        </DashboardCard>

        <DashboardCard title="Next Action Recommendation">
          <p>{nextAction}</p>
        </DashboardCard>

        <DashboardCard title="Notification Intelligence">
          {notifications.length === 0 ? (
            <p className="muted">No active nudges.</p>
          ) : (
            <ul>
              {notifications.map((notice) => (
                <li key={notice}>{notice}</li>
              ))}
            </ul>
          )}
        </DashboardCard>
      </div>
    </section>
  );
}

