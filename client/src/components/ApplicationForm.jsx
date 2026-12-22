import { useEffect, useRef, useState } from 'react';
import { COLUMNS, toInputDate } from '../utils/constants.js';

const blank = { company: '', role: '', status: 'wishlist', location: '', jobUrl: '', appliedDate: '', followUpDate: '', notes: '' };

const fromApplication = (a) => ({
  company: a.company, role: a.role, status: a.status, location: a.location || '', jobUrl: a.jobUrl || '',
  appliedDate: toInputDate(a.appliedDate), followUpDate: toInputDate(a.followUpDate), notes: a.notes || '',
});

// Mirrors the server rules so people get instant feedback; the server remains the source of truth.
export function validate(values) {
  const errors = {};
  if (!values.company.trim()) errors.company = 'Enter the company name';
  if (!values.role.trim()) errors.role = 'Enter the role';
  if (values.jobUrl && !/^https?:\/\/\S+\.\S+/.test(values.jobUrl.trim())) errors.jobUrl = 'Use a full link starting with http:// or https://';
  if (values.appliedDate && values.followUpDate && values.followUpDate < values.appliedDate) {
    errors.followUpDate = 'Follow-up should be after the applied date';
  }
  return errors;
}

export default function ApplicationForm({ initial, onSubmit, onClose }) {
  const editing = Boolean(initial);
  const [values, setValues] = useState(initial ? fromApplication(initial) : blank);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    setServerError('');
    try {
      await onSubmit(values);
      onClose();
    } catch (err) {
      setServerError(err.message);
      setBusy(false);
    }
  };

  const field = (key, label, props = {}) => (
    <label className={errors[key] ? 'invalid' : ''}>
      {label}
      <input value={values[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} {...props} />
      {errors[key] && <small className="error">{errors[key]}</small>}
    </label>
  );

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title" onSubmit={submit} noValidate>
        <h2 id="form-title">{editing ? 'Edit application' : 'Add application'}</h2>
        <div className="grid">
          {field('company', 'Company', { ref: firstField, maxLength: 80 })}
          {field('role', 'Role', { maxLength: 80 })}
          <label>
            Stage
            <select value={values.status} onChange={set('status')}>
              {COLUMNS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </label>
          {field('location', 'Location', { maxLength: 80 })}
          {field('appliedDate', 'Applied on', { type: 'date' })}
          {field('followUpDate', 'Follow up on', { type: 'date' })}
        </div>
        {field('jobUrl', 'Job post link', { type: 'url', placeholder: 'https://' })}
        <label>
          Notes
          <textarea rows={3} maxLength={2000} value={values.notes} onChange={set('notes')} />
        </label>
        {serverError && <p className="error" role="alert">{serverError}</p>}
        <div className="actions">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : 'Save application'}</button>
        </div>
      </form>
    </div>
  );
}
