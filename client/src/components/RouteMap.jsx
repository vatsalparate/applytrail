import { STAGES } from '../utils/constants.js';

// The signature element: pipeline stats drawn as stops along a single route.
export default function RouteMap({ stats }) {
  const counts = stats?.byStatus ?? {};
  return (
    <section className="routemap" aria-label="Pipeline summary">
      <ol className="route">
        {STAGES.map((s) => (
          <li key={s.key} className={`stop stop-${s.key}`}>
            <span className="dot" aria-hidden="true" />
            <strong className="count">{counts[s.key] ?? 0}</strong>
            <span className="stop-label">{s.label}</span>
          </li>
        ))}
      </ol>
      <dl className="facts">
        <div>
          <dt>Interview rate</dt>
          <dd>{stats ? `${stats.interviewRate}%` : '–'}</dd>
        </div>
        <div className={stats?.followUpsDue ? 'due' : ''}>
          <dt>Follow-ups due</dt>
          <dd>{stats?.followUpsDue ?? '–'}</dd>
        </div>
        <div>
          <dt>Closed</dt>
          <dd>{counts.rejected ?? 0}</dd>
        </div>
      </dl>
    </section>
  );
}
