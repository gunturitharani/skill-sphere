import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import PageHeader from '../../layouts/PageHeader';
import StatCard from '../../components/StatCard';
import ReadinessLadder from '../../components/ReadinessLadder';
import Loading from '../../components/Loading';
import { studentApi } from '../../services/endpoints';
import { useAuth } from '../../contexts/AuthContext';

const COLORS = ['#F2A93B', '#3FA796', '#E4572E', '#6B7080'];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([studentApi.getDashboard(), studentApi.getSkills()])
      .then(([dashRes, skillsRes]) => {
        setDashboard(dashRes.data.data);
        setSkills(skillsRes.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Loading your dashboard…" />;

  const levelCounts = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'].map((lvl) => ({
    name: lvl.charAt(0) + lvl.slice(1).toLowerCase(),
    value: skills.filter((s) => s.level === lvl).length,
  })).filter((d) => d.value > 0);

  const growthBars = [
    { name: 'Certificates', total: dashboard.totalCertificates, approved: dashboard.approvedCertificates },
    { name: 'Projects', total: dashboard.totalProjects, approved: dashboard.approvedProjects },
    { name: 'Internships', total: dashboard.totalInternships, approved: dashboard.totalInternships },
  ];

  return (
    <>
      <PageHeader title={`Welcome, ${user?.fullName?.split(' ')[0]}`} subtitle="Here's where your growth stands today." />
      <div className="page-content">
        <div className="grid grid-4 mb-16">
          <StatCard label="Skills tracked" value={dashboard.totalSkills} />
          <StatCard label="Certificates" value={dashboard.totalCertificates} sub={`${dashboard.approvedCertificates} approved`} />
          <StatCard label="Projects" value={dashboard.totalProjects} sub={`${dashboard.approvedProjects} approved`} />
          <StatCard label="Internships" value={dashboard.totalInternships} />
        </div>

        <div className="grid grid-2">
          <div className="card card-pad">
            <div className="card-header">
              <h3>Placement readiness</h3>
              <span className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)' }}>
                {dashboard.placementReadinessScore}<span style={{ fontSize: '0.9rem', color: 'var(--slate-muted)' }}>/100</span>
              </span>
            </div>
            <ReadinessLadder score={dashboard.placementReadinessScore} />
            <p className="text-muted mt-16" style={{ fontSize: '0.82rem' }}>
              Score climbs as you add verified skills, approved certificates, projects and internships.
              See the full breakdown on the Placement Readiness page.
            </p>
          </div>

          <div className="card card-pad">
            <div className="card-header"><h3>Skill level distribution</h3></div>
            {levelCounts.length === 0 ? (
              <p className="text-muted" style={{ fontSize: '0.85rem' }}>Add your first skill to see this chart.</p>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={levelCounts} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {levelCounts.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="card card-pad mt-16">
          <div className="card-header"><h3>Growth: submitted vs. approved</h3></div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={growthBars}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEBE1" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" fill="#EEEBE1" radius={[4, 4, 0, 0]} name="Submitted" />
              <Bar dataKey="approved" fill="#F2A93B" radius={[4, 4, 0, 0]} name="Approved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
