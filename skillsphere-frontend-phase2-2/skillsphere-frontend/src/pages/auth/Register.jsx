import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';
import { publicApi } from '../../services/endpoints';

export default function Register() {
  const { register } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', rollNumber: '', departmentId: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    publicApi.getDepartments()
      .then((res) => setDepartments(res.data || []))
      .catch(() => setDepartments([]));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form, departmentId: form.departmentId ? Number(form.departmentId) : null };
      const user = await register(payload);
      pushToast(`Account created — welcome, ${user.fullName.split(' ')[0]}`);
      navigate('/student/dashboard');
    } catch (err) {
      pushToast(extractErrorMessage(err, 'Could not create your account'), 'error');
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
        <div className="auth-visual-title">Start building your skill ladder from day one.</div>
        <div className="auth-visual-quote">Your roll number, department and academic details set up your profile — you can add skills, certificates and projects right after.</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card" style={{ maxWidth: 420 }}>
          <h2>Create your student account</h2>
          <p className="sub">Takes less than a minute.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input id="fullName" name="fullName" required value={form.fullName} onChange={handleChange} placeholder="Jordan Rivera" />
            </div>
            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@college.edu" />
              </div>
              <div className="field">
                <label htmlFor="rollNumber">Roll number</label>
                <input id="rollNumber" name="rollNumber" required value={form.rollNumber} onChange={handleChange} placeholder="21CSE001" />
              </div>
            </div>
            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" required minLength={6} value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
              </div>
              <div className="field">
                <label htmlFor="departmentId">Department</label>
                <select id="departmentId" name="departmentId" value={form.departmentId} onChange={handleChange}>
                  <option value="">Select…</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.code || d.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>
          <p className="sub mt-16">
            Already have an account? <Link to="/login" className="link-accent">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
