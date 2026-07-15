import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

export default function Login() {
  const { login } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      pushToast(`Welcome back, ${user.fullName.split(' ')[0]}`);
      navigate(user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err) {
      pushToast(extractErrorMessage(err, 'Invalid email or password'), 'error');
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
        <div>
          <div className="auth-visual-title">Every skill you add is another rung climbed toward placement-ready.</div>
        </div>
        <div className="auth-visual-quote">Track skills, certificates, projects and internships in one place — and see exactly how close you are to placement-ready.</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h2>Log in</h2>
          <p className="sub">Enter your credentials to access your portal.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@college.edu" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
            </div>
            <div className="flex-between mb-16">
              <span />
              <Link to="/forgot-password" style={{ fontSize: '0.82rem' }} className="text-muted">Forgot password?</Link>
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
              {submitting ? 'Logging in…' : 'Log in'}
            </button>
          </form>
          <p className="sub mt-16">
            New student?<button
  type="button"
  onClick={() => {
    console.log("Register clicked");
    navigate("/register");
  }}
>
  Create an account
</button>
          </p>
        </div>
      </div>
    </div>
  );
}
