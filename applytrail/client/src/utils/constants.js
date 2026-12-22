// The four stops on the route, in order. "rejected" sits off the route.
export const STAGES = [
  { key: 'wishlist', label: 'Wishlist', hint: 'Roles you plan to apply to' },
  { key: 'applied', label: 'Applied', hint: 'Waiting to hear back' },
  { key: 'interview', label: 'Interview', hint: 'In conversation' },
  { key: 'offer', label: 'Offer', hint: 'Decision time' },
];
export const REJECTED = { key: 'rejected', label: 'Closed', hint: 'Rejected or withdrawn' };
export const COLUMNS = [...STAGES, REJECTED];

export const toInputDate = (iso) => (iso ? String(iso).slice(0, 10) : '');
export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
export const isOverdue = (iso) => Boolean(iso) && new Date(iso) <= new Date();
