import { useEffect, useMemo, useState } from 'react';
import { usePlatform } from '../core/state/platformState.js';
import { runPrpAnalysis } from '../core/integrations/prp/index.js';

export default function AnalyzePage() {
  const { state, dispatch } = usePlatform();
  const selectedJob = useMemo(
    () => state.jobMatches.find((item) => item.id === state.preferences.selectedJobId) || null,
    [state.jobMatches, state.preferences.selectedJobId],
  );
  const [jdText, setJdText] = useState(selectedJob?.jdText || '');

  useEffect(() => {
    if (selectedJob?.jdText) setJdText(selectedJob.jdText);
  }, [selectedJob]);

  const resumeSkills = state.resumeData.skills;
  const latest = state.jdAnalyses[0];

  function handleAnalyze() {
    const result = runPrpAnalysis({
      jdText,
      company: selectedJob?.company || '',
      role: selectedJob?.title || '',
      resumeSkills,
      jobId: selectedJob?.id || undefined,
    });
    dispatch({ type: 'ADD_JD_ANALYSIS', payload: result });
  }

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>JD Analyzer + Round Mapping</h2>
        <p>Analyze selected job descriptions and connect missing skills to resume optimization.</p>
      </div>

      {selectedJob && (
        <div className="info-bar">
          Auto-loaded from saved job: <strong>{selectedJob.title}</strong> at {selectedJob.company}
        </div>
      )}

      <label className="field">
        JD Text
        <textarea value={jdText} onChange={(event) => setJdText(event.target.value)} rows={8} />
      </label>

      <button type="button" className="btn" onClick={handleAnalyze}>
        Analyze JD
      </button>

      {latest && (
        <div className="split-grid analysis-grid">
          <article className="card">
            <h3>Required Skills</h3>
            <div className="chip-wrap">
              {latest.requiredSkills.map((skill) => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </div>
            <p className="muted">Alignment: {latest.alignmentScore}% - PRP Readiness: {latest.readinessScore}%</p>
          </article>

          <article className="card">
            <h3>Missing Resume Alignment</h3>
            {latest.missingSkills.length === 0 ? (
              <p className="muted">Resume is aligned with required skills.</p>
            ) : (
              <ul>
                {latest.missingSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}
          </article>

          <article className="card">
            <h3>Round Mapping</h3>
            <ul>
              {latest.roundMapping.map((round) => (
                <li key={round.title}>
                  <strong>{round.title}:</strong> {round.focus.join(', ')}
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <h3>Top Interview Questions</h3>
            <ul>
              {latest.questions.slice(0, 5).map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </article>

          <article className="card">
            <h3>7-Day Plan</h3>
            <ul>
              {latest.plan7Days.map((day) => (
                <li key={day.day}>
                  <strong>{day.day} - {day.title}:</strong> {day.tasks[0]}
                </li>
              ))}
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}


