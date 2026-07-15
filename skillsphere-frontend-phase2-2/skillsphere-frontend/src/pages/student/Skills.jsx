import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import SkillLadder from '../../components/SkillLadder';
import { studentApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';
import { SKILL_LEVELS } from '../../utils/format';

const EMPTY_FORM = { skillName: '', level: 'BEGINNER', progressPercentage: 20, experience: '' };

export default function Skills() {
  const { pushToast } = useToast();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    studentApi.getSkills().then((res) => setSkills(res.data.data || [])).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (skill) => {
    setEditing(skill);
    setForm({ skillName: skill.skillName, level: skill.level, progressPercentage: skill.progressPercentage, experience: skill.experience || '' });
    setModalOpen(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, progressPercentage: Number(form.progressPercentage) };
      if (editing) {
        await studentApi.updateSkill(editing.id, payload);
        pushToast('Skill updated');
      } else {
        await studentApi.addSkill(payload);
        pushToast('Skill added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      pushToast(extractErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this skill from your profile?')) return;
    try {
      await studentApi.deleteSkill(id);
      pushToast('Skill removed');
      load();
    } catch (err) {
      pushToast(extractErrorMessage(err), 'error');
    }
  };

  return (
    <>
      <PageHeader
        title="Skills"
        subtitle="Every skill is a rung — climb from Beginner to Expert."
        actions={<button className="btn btn-accent" onClick={openAdd}>+ Add skill</button>}
      />
      <div className="page-content">
        {loading ? <Loading /> : skills.length === 0 ? (
          <EmptyState glyph="▲" title="No skills yet" message="Add your first skill to start building your ladder." action={<button className="btn btn-accent" onClick={openAdd}>+ Add skill</button>} />
        ) : (
          <div className="grid grid-3">
            {skills.map((s) => (
              <div key={s.id} className="card card-pad">
                <div className="flex-between mb-16">
                  <div>
                    <h3 style={{ fontSize: '0.95rem' }}>{s.skillName}</h3>
                    <p className="text-muted" style={{ fontSize: '0.76rem' }}>{s.categoryName || 'Uncategorized'}</p>
                  </div>
                  {s.verified && <span className="badge badge-approved">Verified</span>}
                </div>
                <SkillLadder level={s.level} />
                <div className="flex-between mt-16">
                  <span className="text-muted mono" style={{ fontSize: '0.76rem' }}>{s.level} · {s.progressPercentage}%</span>
                </div>
                {s.experience && <p className="text-muted mt-16" style={{ fontSize: '0.8rem' }}>{s.experience}</p>}
                <div className="flex-row mt-16">
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(s)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit skill' : 'Add skill'}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Skill name</label>
            <input name="skillName" required value={form.skillName} onChange={handleChange} disabled={!!editing} placeholder="e.g. Spring Boot" />
          </div>
          <div className="field">
            <label>Level</label>
            <select name="level" value={form.level} onChange={handleChange}>
              {SKILL_LEVELS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Progress ({form.progressPercentage}%)</label>
            <input type="range" min="0" max="100" name="progressPercentage" value={form.progressPercentage} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Experience / notes</label>
            <textarea rows={2} name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. 6 months, used in 2 projects" />
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add skill'}</button>
        </form>
      </Modal>
    </>
  );
}
