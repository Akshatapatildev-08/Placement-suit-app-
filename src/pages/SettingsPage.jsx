import { usePlatform } from '../core/state/platformState.js';

export default function SettingsPage() {
  const { state, dispatch } = usePlatform();
  const prefs = state.preferences;

  return (
    <section className="page-section">
      <div className="section-head">
        <h2>Settings</h2>
        <p>Adjust platform preferences and completion factors used by central readiness scoring.</p>
      </div>

      <div className="split-grid">
        <article className="card">
          <h3>Practice Completion</h3>
          <label className="field">
            Completion (%)
            <input
              type="range"
              min="0"
              max="100"
              value={prefs.practiceCompletion}
              onChange={(event) =>
                dispatch({ type: 'SET_PREFERENCES', payload: { practiceCompletion: Number(event.target.value) } })}
            />
          </label>
          <p>{prefs.practiceCompletion}%</p>
        </article>

        <article className="card">
          <h3>Notification Preferences</h3>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={prefs.notificationsEnabled}
              onChange={(event) =>
                dispatch({ type: 'SET_PREFERENCES', payload: { notificationsEnabled: event.target.checked } })}
            />
            Enable behavior-based nudges
          </label>
        </article>
      </div>
    </section>
  );
}
