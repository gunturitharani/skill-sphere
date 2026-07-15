import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import { studentApi, publicApi } from '../../services/endpoints';
import { useToast } from '../../contexts/ToastContext';
import { extractErrorMessage } from '../../utils/errors';

const EMPTY = {
  fullName: '', phoneNumber: '', gender: '', dateOfBirth: '', departmentId: '',
  year: '', semester: '', section: '', cgpa: '', address: '',
  linkedinUrl: '', githubUrl: '', portfolioUrl: '', aboutMe: '',
};

export default function Profile() {
  const { pushToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    Promise.all([studentApi.getProfile(), publicApi.getDepartments()])
      .then(([profRes, deptRes]) => {
        const p = profRes.data.data;
        setProfile(p);
        setForm({
          fullName: p.fullName || '', phoneNumber: p.phoneNumber || '', gender: p.gender || '',
          dateOfBirth: p.dateOfBirth || '', departmentId: p.departmentId || '',
          year: p.year || '', semester: p.semester || '', section: p.section || '',
          cgpa: p.cgpa || '', address: p.address || '', linkedinUrl: p.linkedinUrl || '',
          githubUrl: p.githubUrl || '', portfolioUrl: p.portfolioUrl || '', aboutMe: p.aboutMe || '',
        });
        setDepartments(deptRes.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        departmentId: form.departmentId ? Number(form.departmentId) : null,
        year: form.year ? Number(form.year) : null,
        semester: form.semester ? Number(form.semester) : null,
        cgpa: form.cgpa ? Number(form.cgpa) : null,
      };
      const res = await studentApi.updateProfile(payload);
      setProfile(res.data.data);
      pushToast('Profile updated');
    } catch (err) {
      pushToast(extractErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading label="Loading profile…" />;

  return (
    <>
      <PageHeader title="Profile" subtitle={`Roll number ${profile.rollNumber}`} />
      <div className="page-content">
        <div className="grid grid-2">
          <div className="card card-pad">
            <div className="card-header"><h3>Personal details</h3></div>
            <form onSubmit={handleSubmit}>
              <div className="field"><label>Full name</label><input name="fullName" value={form.fullName} onChange={handleChange} /></div>
              <div className="form-grid-2">
                <div className="field"><label>Phone number</label><input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} /></div>
                <div className="field"><label>Gender</label>
                  <select name="gender" value={form.gender} onChange={handleChange}>
                    <option value="">Select…</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-grid-2">
                <div className="field"><label>Date of birth</label><input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} /></div>
                <div className="field"><label>Department</label>
                  <select name="departmentId" value={form.departmentId} onChange={handleChange}>
                    <option value="">Select…</option>
                    {departments.map((d) => <option key={d.id} value={d.id}>{d.code || d.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-grid-2">
                <div className="field"><label>Year</label><input type="number" min="1" max="6" name="year" value={form.year} onChange={handleChange} /></div>
                <div className="field"><label>Semester</label><input type="number" min="1" max="12" name="semester" value={form.semester} onChange={handleChange} /></div>
              </div>
              <div className="form-grid-2">
                <div className="field"><label>Section</label><input name="section" value={form.section} onChange={handleChange} /></div>
                <div className="field"><label>CGPA</label><input type="number" step="0.01" min="0" max="10" name="cgpa" value={form.cgpa} onChange={handleChange} /></div>
              </div>
              <div className="field"><label>Address</label><textarea rows={2} name="address" value={form.address} onChange={handleChange} /></div>
              <div className="field"><label>About me</label><textarea rows={3} name="aboutMe" value={form.aboutMe} onChange={handleChange} /></div>
              <div className="form-grid-2">
                <div className="field"><label>LinkedIn URL</label><input name="linkedinUrl" value={form.linkedinUrl} onChange={handleChange} /></div>
                <div className="field"><label>GitHub URL</label><input name="githubUrl" value={form.githubUrl} onChange={handleChange} /></div>
              </div>
              <div className="field"><label>Portfolio URL</label><input name="portfolioUrl" value={form.portfolioUrl} onChange={handleChange} /></div>
              <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
            </form>
          </div>

          <div className="card card-pad" style={{ height: 'fit-content' }}>
            <div className="card-header"><h3>Snapshot</h3></div>
            <div className="field-hint mb-16">Email</div>
            <p className="mono mb-16" style={{ fontSize: '0.9rem' }}>{profile.email}</p>
            <div className="field-hint mb-16">Roll number</div>
            <p className="mono mb-16" style={{ fontSize: '0.9rem' }}>{profile.rollNumber}</p>
            <div className="field-hint mb-16">Department</div>
            <p style={{ fontSize: '0.9rem' }}>{profile.departmentName || 'Not set'}</p>
          </div>
        </div>
      </div>
    </>
  );
}
