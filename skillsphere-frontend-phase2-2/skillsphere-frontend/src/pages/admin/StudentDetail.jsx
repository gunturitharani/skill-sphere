import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import SkillLadder from '../../components/SkillLadder';
import { adminApi } from '../../services/endpoints';
import { formatDate } from '../../utils/format';

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminApi.getStudent(id), adminApi.getStudentSkills(id)])
      .then(([sRes, skRes]) => {
        setStudent(sRes.data.data);
        setSkills(skRes.data.data || []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading label="Loading student…" />;
  if (!student) return null;

  return (
    <>
      <PageHeader title={student.fullName} subtitle={`Roll number ${student.rollNumber} · ${student.departmentName || 'No department'}`} actions={<Link className="btn btn-ghost btn-sm" to="/admin/students">← Back to students</Link>} />
      <div className="page-content">
        <div className="grid grid-2 mb-16">
          <div className="card card-pad">
            <div className="card-header"><h3>Profile</h3></div>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}><strong>Email:</strong> {student.email}</p>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}><strong>Phone:</strong> {student.phoneNumber || '—'}</p>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}><strong>Year / Semester:</strong> {student.year || '—'} / {student.semester || '—'}</p>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}><strong>CGPA:</strong> {student.cgpa ?? '—'}</p>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}><strong>Date of birth:</strong> {formatDate(student.dateOfBirth)}</p>
            <p style={{ fontSize: '0.85rem' }}><strong>Status:</strong> <span className={`badge ${student.active ? 'badge-approved' : 'badge-rejected'}`}>{student.active ? 'Active' : 'Inactive'}</span></p>
          </div>
          <div className="card card-pad">
            <div className="card-header"><h3>Links & about</h3></div>
            <p style={{ fontSize: '0.85rem', marginBottom: 8 }}>{student.aboutMe || 'No bio provided.'}</p>
            <div className="flex-row mt-16">
              {student.linkedinUrl && <a className="link-accent" href={student.linkedinUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem' }}>LinkedIn ↗</a>}
              {student.githubUrl && <a className="link-accent" href={student.githubUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem' }}>GitHub ↗</a>}
              {student.portfolioUrl && <a className="link-accent" href={student.portfolioUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem' }}>Portfolio ↗</a>}
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <div className="card-header"><h3>Skills</h3></div>
          {skills.length === 0 ? <p className="text-muted" style={{ fontSize: '0.85rem' }}>No skills added yet.</p> : (
            <div className="grid grid-3">
              {skills.map((s) => (
                <div key={s.id}>
                  <div className="flex-between mb-16">
                    <strong style={{ fontSize: '0.85rem' }}>{s.skillName}</strong>
                    <span className="text-muted mono" style={{ fontSize: '0.72rem' }}>{s.level}</span>
                  </div>
                  <SkillLadder level={s.level} size="mini" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
