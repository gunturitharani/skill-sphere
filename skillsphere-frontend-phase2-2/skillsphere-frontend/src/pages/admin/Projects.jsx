import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

const FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

export default function AdminProjects() {
  const { pushToast } = useToast();
  const [filter, setFilter] = useState('PENDING');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(null);
  const [remarks, setRemarks] = useState('');

  const load = () => {
    setLoading(true);
    adminApi.getProjects(filter === 'ALL' ? null : filter, 0, 50)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const handleReview = async (status) => {
    try {
      await adminApi.reviewProject(reviewing.id, { status, adminRemarks: remarks });
      pushToast(`Project ${status.toLowerCase()}`);
      setReviewing(null);
      setRemarks('');
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Projects" subtitle="Review and approve student-submitted projects." />
      <div className="page-content">
        <div className="pill-tabs mb-16">
          {FILTERS.map((f) => (
            <button key={f} className={`pill-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f.charAt(0) + f.slice(1).toLowerCase()}</button>
          ))}
        </div>

        {loading ? <Loading /> : !data || data.content.length === 0 ? (
          <EmptyState glyph="◫" title="Nothing here" message="No projects match this filter." />
        ) : (
          <div className="grid grid-2">
            {data.content.map((p) => (
              <div key={p.id} className="card card-pad">
                <div className="flex-between mb-16">
                  <div>
                    <h3 style={{ fontSize: '0.95rem' }}>{p.projectName}</h3>
                    <p className="text-muted" style={{ fontSize: '0.78rem' }}>{p.studentName}</p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{p.description}</p>
                {p.technologiesUsed && <p className="mono mt-16" style={{ fontSize: '0.76rem', color: 'var(--slate-muted)' }}>{p.technologiesUsed}</p>}
                <div className="flex-row mt-16">
                  {p.githubLink && <a href={p.githubLink} target="_blank" rel="noreferrer" className="link-accent" style={{ fontSize: '0.8rem' }}>GitHub ↗</a>}
                </div>
                {p.status === 'PENDING' && (
                  <button className="btn btn-ghost btn-sm mt-16" onClick={() => { setReviewing(p); setRemarks(''); }}>Review</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

 <Modal
  open={!!reviewing}
  onClose={() => setReviewing(null)}
  title={`Review: ${reviewing?.projectName || ""}`}
>
  <p className="text-muted mb-16" style={{ fontSize: "0.85rem" }}>
    Submitted by {reviewing?.studentName}.
  </p>

  <div className="field">
    <label>Description</label>
    <p>{reviewing?.description || "N/A"}</p>
  </div>

  <div className="field">
    <label>Technologies Used</label>
    <p>{reviewing?.technologiesUsed || "N/A"}</p>
  </div>

  {reviewing?.githubLink && (
    <div className="field">
      <label>GitHub Repository</label>
      <br />
      <a href={reviewing.githubLink} target="_blank" rel="noopener noreferrer">
        🔗 View GitHub Repository
      </a>
    </div>
  )}

  {reviewing?.liveUrl && (
    <div className="field">
      <label>Live Project</label>
      <br />
      <a href={reviewing.liveUrl} target="_blank" rel="noopener noreferrer">
        🔗 Open Live Project
      </a>
    </div>
  )}

  <div className="field mt-16">
    <label>Remarks</label>
    <textarea
      value={remarks}
      onChange={(e) => setRemarks(e.target.value)}
      rows={4}
      placeholder="Enter remarks..."
      style={{
        width: "100%",
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "flex-end",
      gap: "12px",
      marginTop: "20px",
    }}
  >
    <button
      className="btn btn-danger"
      onClick={() => handleReview("REJECTED")}
    >
      Reject
    </button>

    <button
      className="btn btn-primary"
      onClick={() => handleReview("APPROVED")}
    >
      Approve
    </button>
  </div>
</Modal>

</>
);
}
    