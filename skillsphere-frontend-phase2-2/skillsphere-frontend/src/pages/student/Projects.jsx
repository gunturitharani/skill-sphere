import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { studentApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

const EMPTY_FORM = { projectName: '', description: '', technologiesUsed: '', githubLink: '', liveUrl: '', startDate: '', endDate: '', imagePath: '' };

export default function Projects() {
  const { pushToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    studentApi.getProjects().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({
      projectName: p.projectName, description: p.description || '', technologiesUsed: p.technologiesUsed || '',
      githubLink: p.githubLink || '', liveUrl: p.liveUrl || '', startDate: p.startDate || '', endDate: p.endDate || '', imagePath: p.imagePath || '',
    });
    setModalOpen(true);
  };
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) { await studentApi.updateProject(editing.id, form); pushToast('Project updated — pending re-approval'); }
      else { await studentApi.addProject(form); pushToast('Project submitted for approval'); }
      setModalOpen(false);
      load();
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try { await studentApi.deleteProject(id); pushToast('Project deleted'); load(); }
    catch (err) { pushToast(extractErrorMessage(err), 'error'); }
  };

  return (
    <>
      <PageHeader title="Projects" subtitle="Showcase your build work for admin approval." actions={<button className="btn btn-accent" onClick={openAdd}>+ Add project</button>} />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="◫" title="No projects yet" message="Add a project you've built to start your portfolio." action={<button className="btn btn-accent" onClick={openAdd}>+ Add project</button>} />
        ) : (
          <div className="grid grid-2">
            {items.map((p) => (
              <div key={p.id} className="card card-pad">
                <div className="flex-between mb-16">
                  <h3 style={{ fontSize: '0.95rem' }}>{p.projectName}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{p.description}</p>
                {p.technologiesUsed && <p className="mono mt-16" style={{ fontSize: '0.76rem', color: 'var(--slate-muted)' }}>{p.technologiesUsed}</p>}
                <div className="flex-row mt-16">
                  {p.githubLink && <a href={p.githubLink} target="_blank" rel="noreferrer" className="link-accent" style={{ fontSize: '0.8rem' }}>GitHub ↗</a>}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link-accent" style={{ fontSize: '0.8rem' }}>Live ↗</a>}
                </div>
                {p.adminRemarks && <p className="text-muted mt-16" style={{ fontSize: '0.78rem' }}>Admin: {p.adminRemarks}</p>}
                <div className="flex-row mt-16">
                  {p.status !== 'APPROVED' && <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>Edit</button>}
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit project' : 'Add project'}>
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Project name</label><input name="projectName" required value={form.projectName} onChange={handleChange} /></div>
          <div className="field"><label>Description</label><textarea rows={3} name="description" value={form.description} onChange={handleChange} /></div>
          <div className="field"><label>Technologies used</label><input name="technologiesUsed" value={form.technologiesUsed} onChange={handleChange} placeholder="Spring Boot, React, MySQL" /></div>
          <div className="form-grid-2">
            <div className="field"><label>GitHub link</label><input name="githubLink" value={form.githubLink} onChange={handleChange} /></div>
            <div className="field"><label>Live URL</label><input name="liveUrl" value={form.liveUrl} onChange={handleChange} /></div>
          </div>
          <div className="form-grid-2">
            <div className="field"><label>Start date</label><input type="date" name="startDate" value={form.startDate} onChange={handleChange} /></div>
            <div className="field"><label>End date</label><input type="date" name="endDate" value={form.endDate} onChange={handleChange} /></div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Submit'}</button>
        </form>
      </Modal>
    </>
  );
}
