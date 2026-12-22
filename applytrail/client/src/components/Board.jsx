import { COLUMNS } from '../utils/constants.js';
import ApplicationCard from './ApplicationCard.jsx';

export default function Board({ applications, loading, searching, ...handlers }) {
  return (
    <div className="board" aria-busy={loading}>
      {COLUMNS.map((col) => {
        const items = applications.filter((a) => a.status === col.key);
        return (
          <section key={col.key} className={`column column-${col.key}`} aria-label={col.label}>
            <h2>
              {col.label} <span className="pill">{items.length}</span>
            </h2>
            {items.length === 0 && !loading && (
              <p className="empty">{searching ? 'No matches here.' : col.hint}</p>
            )}
            {items.map((a) => <ApplicationCard key={a._id} application={a} {...handlers} />)}
          </section>
        );
      })}
    </div>
  );
}
