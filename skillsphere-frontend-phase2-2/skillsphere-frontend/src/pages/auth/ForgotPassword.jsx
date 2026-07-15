import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../../services/endpoints';
import { extractErrorMessage } from '../../utils/errors';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await authApi.forgotPassword({ email });
      setDone(true);
    } catch (err) {
      setError(extractErrorMessage(err));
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
        <div className="auth-visual-title">Forgot your password? No problem — we'll help you back in.</div>
        <div />
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h2>Reset your password</h2>
          <p className="sub">Enter the email on your account.</p>
          {done ? (
            <div className="card card-pad" style={{ background: 'var(--teal-dim)', border: 'none' }}>
              <p style={{ fontSize: '0.88rem' }}>
                If an account exists for that email, reset instructions have been generated. Check with your
                administrator if you don't receive them (Phase 1 does not yet send email).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@college.edu" />
              </div>
              {error && <p className="field-error mb-16">{error}</p>}
              <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
                {submitting ? 'Sending…' : 'Send reset instructions'}
              </button>
            </form>
          )}
          <p className="sub mt-16">
            <Link to="/login" className="link-accent">Back to log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
