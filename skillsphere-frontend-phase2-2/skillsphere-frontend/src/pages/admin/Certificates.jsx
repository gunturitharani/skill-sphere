import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';
import { formatDate } from '../../utils/format';

const FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

export default function AdminCertificates() {
  const { pushToast } = useToast();
  const [filter, setFilter] = useState('PENDING');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(null);
  const [remarks, setRemarks] = useState('');

  const load = () => {
    setLoading(true);
    adminApi.getCertificates(filter === 'ALL' ? null : filter, 0, 50)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const handleReview = async (status) => {
    try {
      await adminApi.reviewCertificate(reviewing.id, { status, adminRemarks: remarks });
      pushToast(`Certificate ${status.toLowerCase()}`);
      setReviewing(null);
      setRemarks('');
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Certificates" subtitle="Review and approve student-uploaded certificates." />
      <div className="page-content">
        <div className="pill-tabs mb-16">
          {FILTERS.map((f) => (
            <button key={f} className={`pill-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f.charAt(0) + f.slice(1).toLowerCase()}</button>
          ))}
        </div>

        {loading ? <Loading /> : !data || data.content.length === 0 ? (
          <EmptyState glyph="▣" title="Nothing here" message="No certificates match this filter." />
        ) : (
          <div className="card">
            <table>
              <thead><tr><th>Student</th><th>Certificate</th><th>Provider</th><th>Issued</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {data.content.map((c) => (
                  <tr key={c.id}>
                    <td>{c.studentName}</td>
                    <td><strong>{c.certificateName}</strong></td>
                    <td>{c.provider || '—'}</td>
                    <td>{formatDate(c.issueDate)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      {c.status === 'PENDING' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => { setReviewing(c); setRemarks(''); }}>Review</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
  open={!!reviewing}
  onClose={() => setReviewing(null)}
  title={`Review: ${reviewing?.certificateName || ''}`}
>
  <p
    className="text-muted mb-16"
    style={{ fontSize: "0.85rem" }}
  >
    Submitted by {reviewing?.studentName}, provider:{" "}
    {reviewing?.provider || "N/A"}.
  </p>

  {/* Certificate Link */}
  {reviewing?.certificateFilePath && (
    <div className="field">
      <label>Certificate</label>
      <br />
      <a
        href={reviewing.certificateFilePath}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "blue",
          textDecoration: "underline",
          fontWeight: "bold"
        }}
      >
        🔗 View Certificate
      </a>
    </div>
  )}

  <div className="field">
    <label>Remarks (optional)</label>
    <textarea
      rows={3}
      value={remarks}
      onChange={(e) => setRemarks(e.target.value)}
      placeholder="Visible to the student"
    />
  </div>

  <div className="flex-row">
    <button
      className="btn btn-primary"
      style={{ background: "var(--teal)" }}
      onClick={() => handleReview("APPROVED")}
    >
      Approve
    </button>

    <button
      className="btn btn-danger"
      onClick={() => handleReview("REJECTED")}
    >
      Reject
    </button>
  </div>
</Modal>
    </>
  );
}
