import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

export function useApplications(filters) {
  const { search, sort } = filters;
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshStats = useCallback(() => api.stats().then(setStats).catch(() => {}), []);

  useEffect(() => {
    let ignore = false; // drops responses from outdated searches
    setLoading(true);
    Promise.all([api.listApplications({ search, sort }), api.stats()])
      .then(([list, s]) => {
        if (ignore) return;
        setApplications(list.applications);
        setStats(s);
        setError('');
      })
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [search, sort]);

  const create = async (payload) => {
    const { application } = await api.createApplication(payload);
    setApplications((prev) => [application, ...prev]);
    refreshStats();
  };

  const update = async (id, payload) => {
    const { application } = await api.updateApplication(id, payload);
    setApplications((prev) => prev.map((a) => (a._id === id ? application : a)));
    refreshStats();
  };

  // Optimistic: the card moves immediately and snaps back if the server refuses.
  const move = async (id, status) => {
    const before = applications;
    setApplications((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
    try {
      const { application } = await api.updateStatus(id, status);
      setApplications((prev) => prev.map((a) => (a._id === id ? application : a)));
      refreshStats();
    } catch (e) {
      setApplications(before);
      setError(e.message);
    }
  };

  const remove = async (id) => {
    await api.deleteApplication(id);
    setApplications((prev) => prev.filter((a) => a._id !== id));
    refreshStats();
  };

  return { applications, stats, loading, error, dismissError: () => setError(''), create, update, move, remove };
}
