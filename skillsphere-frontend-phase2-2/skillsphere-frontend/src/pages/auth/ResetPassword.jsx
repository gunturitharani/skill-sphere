import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function ResetPassword() {
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ token: '', newPassword: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await authApi.resetPassword(form);
      pushToast('Password reset. You can log in now.');
      navigate('/login');
    } catch (err) {
      pushToast(extractErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <div className="sidebar-brand" style={{ padding: 0 }}>
          <span className="mark">SS</span>
          SkillSphere
        </div>
        <div className="auth-visual-title">Paste your reset token and choose a new password.</div>
        <div />
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h2>Set a new password</h2>
          <p className="sub">Use the token generated for you.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="token">Reset token</label>
              <input id="token" name="token" required value={form.token} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="newPassword">New password</label>
              <input id="newPassword" name="newPassword" type="password" required minLength={6} value={form.newPassword} onChange={handleChange} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
              {submitting ? 'Saving…' : 'Reset password'}
            </button>
          </form>
          <p className="sub mt-16">
            <Link to="/login" className="link-accent">Back to log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
