import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { studentApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

const EMPTY_FORM = { companyName: '', position: '', duration: '', skillsLearned: '', location: '', offerLetterPath: '', internshipCertificatePath: '' };

export default function Internships() {
  const { pushToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    studentApi.getInternships().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await studentApi.addInternship(form);
      pushToast('Internship submitted for verification');
      setModalOpen(false);
      setForm(EMPTY_FORM);
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this internship?')) return;
    try { await studentApi.deleteInternship(id); pushToast('Internship deleted'); load(); }
    catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Internships" subtitle="Log your industry experience for admin verification." actions={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add internship</button>} />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="◨" title="No internships yet" message="Add an internship to log your industry experience." action={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add internship</button>} />
        ) : (
          <div className="card">
            <table>
              <thead><tr><th>Company</th><th>Position</th><th>Duration</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id}>
                    <td><strong>{i.companyName}</strong></td>
                    <td>{i.position || '—'}</td>
                    <td>{i.duration || '—'}</td>
                    <td><StatusBadge status={i.status} /></td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(i.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add internship">
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Company name</label><input name="companyName" required value={form.companyName} onChange={handleChange} /></div>
          <div className="form-grid-2">
            <div className="field"><label>Position</label><input name="position" value={form.position} onChange={handleChange} /></div>
            <div className="field"><label>Duration</label><input name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 8 weeks" /></div>
          </div>
          <div className="field"><label>Location</label><input name="location" value={form.location} onChange={handleChange} /></div>
          <div className="field"><label>Skills learned</label><textarea rows={2} name="skillsLearned" value={form.skillsLearned} onChange={handleChange} /></div>
          <div className="field"><label>Offer letter URL</label><input name="offerLetterPath" value={form.offerLetterPath} onChange={handleChange} /></div>
          <div className="field"><label>Internship certificate URL</label><input name="internshipCertificatePath" value={form.internshipCertificatePath} onChange={handleChange} /></div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Submit'}</button>
        </form>
      </Modal>
    </>
  );
}
