const MAP = {
  PENDING: 'badge-pending',
  APPROVED: 'badge-approved',
  REJECTED: 'badge-rejected',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${MAP[status] || 'badge-neutral'}`}>{status || 'N/A'}</span>;
}
