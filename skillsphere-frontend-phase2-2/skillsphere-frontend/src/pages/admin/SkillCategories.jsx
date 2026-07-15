import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function SkillCategories() {
  const { pushToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi.getCategories().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.createCategory(form.name, form.description);
      pushToast('Category created');
      setModalOpen(false);
      setForm({ name: '', description: '' });
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try { await adminApi.deleteCategory(id); pushToast('Category deleted'); load(); }
    catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Skill Categories" subtitle="Group skills so students can classify what they add." actions={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add category</button>} />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="▲" title="No categories yet" message="Add your first skill category." action={<button className="btn btn-accent" onClick={() => setModalOpen(true)}>+ Add category</button>} />
        ) : (
          <div className="grid grid-3">
            {items.map((c) => (
              <div key={c.id} className="card card-pad">
                <div className="flex-between">
                  <strong style={{ fontSize: '0.9rem' }}>{c.name}</strong>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                </div>
                {c.description && <p className="text-muted mt-16" style={{ fontSize: '0.82rem' }}>{c.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add skill category">
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Name</label><input name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Cloud & DevOps" /></div>
          <div className="field"><label>Description</label><textarea rows={2} name="description" value={form.description} onChange={handleChange} /></div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Create category'}</button>
        </form>
      </Modal>
    </>
  );
}
