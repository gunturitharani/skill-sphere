import { useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import { adminApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

const TYPES = ['ANNOUNCEMENT', 'PLACEMENT_NEWS', 'COURSE_UPDATE', 'ASSESSMENT_ALERT'];

export default function AdminNotifications() {
  const { pushToast } = useToast();
  const [form, setForm] = useState({ title: '', message: '', type: 'ANNOUNCEMENT' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await adminApi.broadcast(form.title, form.message, form.type);
      pushToast('Announcement sent to all students');
      setForm({ title: '', message: '', type: 'ANNOUNCEMENT' });
    } catch (err) { pushToast(extractErrorMessage(err), 'error'); }
    finally { setSending(false); }
  };

  return (
    <>
      <PageHeader title="Announcements" subtitle="Broadcast a notification to every student." />
      <div className="page-content">
        <div className="card card-pad" style={{ maxWidth: 520 }}>
          <form onSubmit={handleSubmit}>
            <div className="field"><label>Title</label><input name="title" required value={form.title} onChange={handleChange} placeholder="Placement Drive on 20th July" /></div>
            <div className="field"><label>Message</label><textarea rows={4} name="message" required value={form.message} onChange={handleChange} placeholder="Details students should know…" /></div>
            <div className="field">
              <label>Type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                {TYPES.map((t) => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
              </select>
            </div>
            <button className="btn btn-accent" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Broadcast to all students'}</button>
          </form>
        </div>
      </div>
    </>
  );
}
