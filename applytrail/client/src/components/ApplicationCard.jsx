import { useState } from 'react';
import { STAGES, formatDate, isOverdue } from '../utils/constants.js';

export default function ApplicationCard({ application: a, onMove, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const rejected = a.status === 'rejected';
  const currentIndex = STAGES.findIndex((s) => s.key === a.status);
  const overdue = !rejected && ['applied', 'interview'].includes(a.status) && isOverdue(a.followUpDate);

  return (
    <article className={`card status-${a.status}`}>
      <header>
        <h3>{a.company}</h3>
        <p className="role">{a.role}</p>
        {a.location && <p className="meta">{a.location}</p>}
      </header>

      {!rejected && (
        <ol className="stepper" aria-label={`Stage for ${a.company}`}>
          {STAGES.map((s, i) => (
            <li key={s.key} className={i <= currentIndex ? 'passed' : ''}>
              <button
                type="button"
                className={`step ${i === currentIndex ? 'current' : ''}`}
                aria-current={i === currentIndex ? 'step' : undefined}
                aria-label={`Move to ${s.label}`}
                title={s.label}
                onClick={() => i !== currentIndex && onMove(a._id, s.key)}
              />
            </li>
          ))}
        </ol>
      )}

      <p className="dates">
        {a.appliedDate && <span>Applied {formatDate(a.appliedDate)}</span>}
        {a.followUpDate && (
          <span className={overdue ? 'badge overdue' : 'badge'}>
            {overdue ? 'Follow up now' : `Follow up ${formatDate(a.followUpDate)}`}
          </span>
        )}
      </p>
      {a.notes && <p className="notes">{a.notes}</p>}

      <footer>
        {a.jobUrl && <a href={a.jobUrl} target="_blank" rel="noreferrer noopener">Job post</a>}
        <button type="button" className="link" onClick={() => onEdit(a)}>Edit</button>
        <button type="button" className="link" onClick={() => onMove(a._id, rejected ? 'applied' : 'rejected')}>
          {rejected ? 'Reopen' : 'Close out'}
        </button>
        {confirming ? (
          <button type="button" className="link danger" onClick={() => onDelete(a._id)} onBlur={() => setConfirming(false)} autoFocus>
            Confirm delete
          </button>
        ) : (
          <button type="button" className="link danger" onClick={() => setConfirming(true)}>Delete</button>
        )}
      </footer>
    </article>
  );
}
