import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function Departments() {
  const { pushToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', description: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi.getDepartments().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.createDepartment(form);
      pushToast('Department created');
      setModalOpen(false);
      setForm({ name: '', code: '', description: '' });
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try { await adminApi.deleteDepartment(id); pushToast('Department deleted'); load(); }
    catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Departments" subtitle="Manage academic departments." actions={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add department</button>} />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="▦" title="No departments yet" message="Add your first department." action={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add department</button>} />
        ) : (
          <div className="card">
            <table>
              <thead><tr><th>Name</th><th>Code</th><th>Description</th><th></th></tr></thead>
              <tbody>
                {items.map((d) => (
                  <tr key={d.id}>
                    <td><strong>{d.name}</strong></td>
                    <td className="mono">{d.code || '—'}</td>
                    <td className="text-muted">{d.description || '—'}</td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(d.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add department">
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Name</label><input name="name" required value={form.name} onChange={handleChange} placeholder="Computer Science and Engineering" /></div>
          <div className="field"><label>Code</label><input name="code" value={form.code} onChange={handleChange} placeholder="CSE" /></div>
          <div className="field"><label>Description</label><textarea rows={2} name="description" value={form.description} onChange={handleChange} /></div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Create department'}</button>
        </form>
      </Modal>
    </>
  );
}
