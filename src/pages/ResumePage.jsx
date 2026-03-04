import { usePlatform } from '../core/state/platformState.js';
import { computeResumeScore } from '../core/scoring/resumeScore.js';

function toArray(text) {
  return String(text || '').split(',').map((item) => item.trim()).filter(Boolean);
}

export default function ResumePage() {
  const { state, dispatch } = usePlatform();

  const resume = state.resumeData;
  const resumeScore = computeResumeScore(resume);
  const latestAnalysis = state.jdAnalyses[0];
  const projectDraft = resume.projectDraft || { title: '', description: '' };
  const experienceDraft = resume.experienceDraft || { company: '', role: '', details: '' };
  const educationDraft = resume.educationDraft || { school: '', degree: '', details: '' };

  function updateResume(patch) {
    dispatch({ type: 'SET_RESUME_DATA', payload: patch });
  }

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Resume Builder + ATS Scoring</h2>
        <p>Deterministic resume scoring connected to JD skill alignment and platform readiness.</p>
      </div>

      <div className="split-grid resume-grid">
        <article className="card">
          <h3>Resume Fields</h3>
          <label className="field">Name
            <input value={resume.name} onChange={(event) => updateResume({ name: event.target.value })} />
          </label>
          <label className="field">Email
            <input value={resume.email} onChange={(event) => updateResume({ email: event.target.value })} />
          </label>
          <label className="field">Phone
            <input value={resume.phone} onChange={(event) => updateResume({ phone: event.target.value })} />
          </label>
          <label className="field">Location
            <input value={resume.location} onChange={(event) => updateResume({ location: event.target.value })} />
          </label>
          <label className="field">Summary
            <textarea rows={4} value={resume.summary} onChange={(event) => updateResume({ summary: event.target.value })} />
          </label>
          <label className="field">Skills (comma separated)
            <input
              value={resume.skills.join(', ')}
              onChange={(event) => updateResume({ skills: toArray(event.target.value) })}
            />
          </label>
          <label className="field">GitHub
            <input
              value={resume.links.github}
              onChange={(event) => dispatch({ type: 'SET_RESUME_LINKS', payload: { github: event.target.value } })}
            />
          </label>
          <label className="field">LinkedIn
            <input
              value={resume.links.linkedin}
              onChange={(event) => dispatch({ type: 'SET_RESUME_LINKS', payload: { linkedin: event.target.value } })}
            />
          </label>
        </article>

        <article className="card">
          <h3>Projects</h3>
          <label className="field">Project Title
            <input
              value={projectDraft.title}
              onChange={(event) => updateResume({ projectDraft: { ...projectDraft, title: event.target.value } })}
            />
          </label>
          <label className="field">Description
            <textarea
              rows={3}
              value={projectDraft.description}
              onChange={(event) => updateResume({ projectDraft: { ...projectDraft, description: event.target.value } })}
            />
          </label>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              if (!projectDraft.title && !projectDraft.description) return;
              updateResume({ projects: [...resume.projects, projectDraft] });
              updateResume({ projectDraft: { title: '', description: '' } });
            }}
          >
            Add Project
          </button>
          <ul>
            {resume.projects.map((item, index) => (
              <li key={`${item.title}-${index}`}>{item.title || 'Untitled'} - {item.description}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3>Experience</h3>
          <label className="field">Company
            <input
              value={experienceDraft.company}
              onChange={(event) => updateResume({ experienceDraft: { ...experienceDraft, company: event.target.value } })}
            />
          </label>
          <label className="field">Role
            <input
              value={experienceDraft.role}
              onChange={(event) => updateResume({ experienceDraft: { ...experienceDraft, role: event.target.value } })}
            />
          </label>
          <label className="field">Bullets / Details
            <textarea
              rows={3}
              value={experienceDraft.details}
              onChange={(event) => updateResume({ experienceDraft: { ...experienceDraft, details: event.target.value } })}
            />
          </label>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              if (!experienceDraft.company && !experienceDraft.role && !experienceDraft.details) return;
              updateResume({ experience: [...resume.experience, experienceDraft] });
              updateResume({ experienceDraft: { company: '', role: '', details: '' } });
            }}
          >
            Add Experience
          </button>
          <ul>
            {resume.experience.map((item, index) => (
              <li key={`${item.company}-${index}`}>{item.company || 'Unknown'} - {item.role}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3>Education</h3>
          <label className="field">School
            <input
              value={educationDraft.school}
              onChange={(event) => updateResume({ educationDraft: { ...educationDraft, school: event.target.value } })}
            />
          </label>
          <label className="field">Degree
            <input
              value={educationDraft.degree}
              onChange={(event) => updateResume({ educationDraft: { ...educationDraft, degree: event.target.value } })}
            />
          </label>
          <label className="field">Details
            <textarea
              rows={2}
              value={educationDraft.details}
              onChange={(event) => updateResume({ educationDraft: { ...educationDraft, details: event.target.value } })}
            />
          </label>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              if (!educationDraft.school && !educationDraft.degree && !educationDraft.details) return;
              updateResume({ education: [...resume.education, educationDraft] });
              updateResume({ educationDraft: { school: '', degree: '', details: '' } });
            }}
          >
            Add Education
          </button>
          <ul>
            {resume.education.map((item, index) => (
              <li key={`${item.school}-${index}`}>{item.school || 'Unknown'} - {item.degree}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="info-stack">
        <div className="info-bar">
          Resume ATS Score: <strong>{resumeScore}/100</strong>
        </div>
        {latestAnalysis && latestAnalysis.missingSkills.length > 0 && (
          <div className="info-bar">
            Resume alignment suggestions: {latestAnalysis.missingSkills.join(', ')}
          </div>
        )}
        {latestAnalysis && (
          <div className="info-bar">
            Suggested edits: {latestAnalysis.suggestions?.slice(0, 2).join(' | ') || 'No pending edits.'}
          </div>
        )}
      </div>
    </section>
  );
}

