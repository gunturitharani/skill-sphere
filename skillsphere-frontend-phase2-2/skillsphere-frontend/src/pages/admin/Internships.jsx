import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function AdminInternships() {
  const { pushToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminApi.getInternships(0, 50).then((res) => setData(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleReview = async (id, status) => {
    try {
      await adminApi.reviewInternship(id, { status });
      pushToast(`Internship ${status.toLowerCase()}`);
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Internships" subtitle="Verify student-submitted internships." />
      <div className="page-content">
        {loading ? <Loading /> : !data || data.content.length === 0 ? (
          <EmptyState glyph="◨" title="No internships yet" message="Submitted internships will appear here." />
        ) : (
          <div className="card">
            <table>
              <thead><tr><th>Student</th><th>Company</th><th>Position</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {data.content.map((i) => (
                  <tr key={i.id}>
                    <td>Student #{i.studentId}</td>
                    <td><strong>{i.companyName}</strong></td>
                    <td>{i.position || '—'}</td>
                    <td><StatusBadge status={i.status} /></td>
                    <td>
                      {i.status === 'PENDING' && (
                        <div className="flex-row">
                          <button className="btn btn-sm" style={{ background: 'var(--teal-dim)', color: 'var(--teal)' }} onClick={() => handleReview(i.id, 'APPROVED')}>Approve</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleReview(i.id, 'REJECTED')}>Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
