import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function Students() {
  const { pushToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');

  const load = () => {
    setLoading(true);
    adminApi.getStudents(page, 10, search).then((res) => setData(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, [page]);

  const handleSearchSubmit = (e) => { e.preventDefault(); setPage(0); load(); };

  const toggleActive = async (student) => {
    try {
      if (student.active) await adminApi.deactivateStudent(student.userId);
      else await adminApi.activateStudent(student.userId);
      pushToast(student.active ? 'Student deactivated' : 'Student activated');
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Students" subtitle="Search, review and manage student accounts." />
      <div className="page-content">
        <form onSubmit={handleSearchSubmit} className="flex-row mb-16">
          <input
            style={{ maxWidth: 280, padding: '9px 12px', border: '1px solid var(--hairline)', borderRadius: 6 }}
            placeholder="Search by name or roll number…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-ghost" type="submit">Search</button>
        </form>

        {loading ? <Loading /> : !data || data.content.length === 0 ? (
          <EmptyState glyph="●" title="No students found" message="Try a different search term." />
        ) : (
          <>
            <div className="card">
              <table>
                <thead><tr><th>Name</th><th>Roll No.</th><th>Department</th><th>CGPA</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {data.content.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.fullName}</strong><div className="text-muted" style={{ fontSize: '0.76rem' }}>{s.email}</div></td>
                      <td className="mono">{s.rollNumber}</td>
                      <td>{s.departmentName || '—'}</td>
                      <td className="mono">{s.cgpa ?? '—'}</td>
                      <td><span className={`badge ${s.active ? 'badge-approved' : 'badge-rejected'}`}>{s.active ? 'Active' : 'Inactive'}</span></td>
                      <td>
                        <div className="flex-row">
                          <Link className="btn btn-ghost btn-sm" to={`/admin/students/${s.id}`}>View</Link>
                          <button className="btn btn-danger btn-sm" onClick={() => toggleActive(s)}>{s.active ? 'Deactivate' : 'Activate'}</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex-row mt-16">
              <button className="btn btn-ghost btn-sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>← Previous</button>
              <span className="text-muted mono" style={{ fontSize: '0.8rem' }}>Page {page + 1} of {data.totalPages || 1}</span>
              <button className="btn btn-ghost btn-sm" disabled={data.last} onClick={() => setPage((p) => p + 1)}>Next →</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
