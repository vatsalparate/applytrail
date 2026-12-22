import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useApplications } from '../hooks/useApplications.js';
import RouteMap from '../components/RouteMap.jsx';
import Board from '../components/Board.jsx';
import ApplicationForm from '../components/ApplicationForm.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('updated');
  const [editing, setEditing] = useState(null); // null = closed, {} = new, application = edit

  // Wait for a pause in typing before hitting the API.
  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput.trim()), 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const { applications, stats, loading, error, dismissError, create, update, move, remove } = useApplications({ search, sort });
  const isNew = editing && !editing._id;
  const empty = !loading && !search && stats?.total === 0;

  const toPayload = (v) => ({ ...v, appliedDate: v.appliedDate || null, followUpDate: v.followUpDate || null });
  const save = (values) => (isNew ? create(toPayload(values)) : update(editing._id, toPayload(values)));

  return (
    <div className="shell">
      <header className="topbar">
        <p className="brand">ApplyTrail</p>
        <div className="who">
          <span>{user.name}</span>
          <button className="link" onClick={logout}>Sign out</button>
        </div>
      </header>

      <main>
        <RouteMap stats={stats} />

        <div className="toolbar">
          <input
            type="search"
            placeholder="Search company, role or location"
            aria-label="Search applications"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <label className="sort">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="updated">Recently updated</option>
              <option value="followUp">Follow-up date</option>
              <option value="company">Company A–Z</option>
            </select>
          </label>
          <button className="btn primary" onClick={() => setEditing({})}>Add application</button>
        </div>

        {error && (
          <p className="banner" role="alert">
            {error} <button className="link" onClick={dismissError}>Dismiss</button>
          </p>
        )}

        {empty ? (
          <section className="first-run">
            <h2>Your trail starts here</h2>
            <p>Add the first role you are interested in. Move it along the route as things progress.</p>
            <button className="btn primary" onClick={() => setEditing({})}>Add your first application</button>
          </section>
        ) : (
          <Board
            applications={applications}
            loading={loading}
            searching={Boolean(search)}
            onMove={move}
            onEdit={setEditing}
            onDelete={remove}
          />
        )}
      </main>

      {editing && (
        <ApplicationForm initial={isNew ? null : editing} onSubmit={save} onClose={() => setEditing(null)} />
      )}
    </div>
  );
}
