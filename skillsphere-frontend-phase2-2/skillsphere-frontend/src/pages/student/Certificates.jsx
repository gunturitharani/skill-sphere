import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { studentApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';
import { formatDate } from '../../utils/format';

const EMPTY_FORM = { certificateName: '', provider: '', certificateNumber: '', category: '', issueDate: '', expiryDate: '', certificateFilePath: '' };

export default function Certificates() {
  const { pushToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    studentApi.getCertificates().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (c) => {
    setEditing(c);
    setForm({
      certificateName: c.certificateName, provider: c.provider || '', certificateNumber: c.certificateNumber || '',
      category: c.category || '', issueDate: c.issueDate || '', expiryDate: c.expiryDate || '', certificateFilePath: c.certificateFilePath || '',
    });
    setModalOpen(true);
  };
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) { await studentApi.updateCertificate(editing.id, form); pushToast('Certificate updated — pending re-approval'); }
      else { await studentApi.addCertificate(form); pushToast('Certificate submitted for approval'); }
      setModalOpen(false);
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this certificate?')) return;
    try { await studentApi.deleteCertificate(id); pushToast('Certificate deleted'); load(); }
    catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Certificates" subtitle="Upload certificates for admin approval." actions={<button className="btn btn-accent" onClick={openAdd}>+ Upload certificate</button>} />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="▣" title="No certificates yet" message="Upload your first certificate to get it verified." action={<button className="btn btn-accent" onClick={openAdd}>+ Upload certificate</button>} />
        ) : (
          <div className="card">
            <table>
              <thead><tr><th>Certificate</th><th>Provider</th><th>Issued</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.certificateName}</strong>{c.adminRemarks && <div className="text-muted" style={{ fontSize: '0.76rem' }}>{c.adminRemarks}</div>}</td>
                    <td>{c.provider || '—'}</td>
                    <td>{formatDate(c.issueDate)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <div className="flex-row">
                        {c.status !== 'APPROVED' && <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}>Edit</button>}
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit certificate' : 'Upload certificate'}>
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Certificate name</label><input name="certificateName" required value={form.certificateName} onChange={handleChange} /></div>
          <div className="form-grid-2">
            <div className="field"><label>Provider</label><input name="provider" value={form.provider} onChange={handleChange} placeholder="e.g. Coursera" /></div>
            <div className="field"><label>Certificate number</label><input name="certificateNumber" value={form.certificateNumber} onChange={handleChange} /></div>
          </div>
          <div className="form-grid-2">
            <div className="field"><label>Category</label><input name="category" value={form.category} onChange={handleChange} /></div>
            <div className="field"><label>Issue date</label><input type="date" name="issueDate" value={form.issueDate} onChange={handleChange} /></div>
          </div>
          <div className="field"><label>Expiry date (optional)</label><input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} /></div>
          <div className="field"><label>Certificate file URL</label><input name="certificateFilePath" value={form.certificateFilePath} onChange={handleChange} placeholder="Link to uploaded file" /><div className="field-hint">File upload endpoints are planned for a later phase — paste a link for now.</div></div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Submit'}</button>
        </form>
      </Modal>
    </>
  );
}
