import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import PageHeader from '../../layouts/PageHeader';
import StatCard from '../../components/StatCard';
import Loading from '../../components/Loading';
import { adminApi } from '../../services/endpoints';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getDashboard().then((res) => setStats(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Loading admin dashboard…" />;

  const chartData = [
    { name: 'Certificates', total: stats.totalCertificates, pending: stats.pendingCertificates },
    { name: 'Projects', total: stats.totalProjects, pending: stats.pendingProjects },
  ];

  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Platform-wide snapshot of students and their submissions." />
      <div className="page-content">
        <div className="grid grid-4 mb-16">
          <StatCard label="Total students" value={stats.totalStudents} sub={`${stats.activeStudents} active`} />
          <StatCard label="Skills tracked" value={stats.totalSkills} />
          <StatCard label="Pending certificates" value={stats.pendingCertificates} sub={`${stats.totalCertificates} total`} />
          <StatCard label="Pending projects" value={stats.pendingProjects} sub={`${stats.totalProjects} total`} />
        </div>

        <div className="grid grid-2">
          <div className="card card-pad">
            <div className="card-header"><h3>Submitted vs. pending review</h3></div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEEBE1" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="total" fill="#EEEBE1" radius={[4, 4, 0, 0]} name="Total" />
                <Bar dataKey="pending" fill="#E4572E" radius={[4, 4, 0, 0]} name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card card-pad">
            <div className="card-header"><h3>Internships logged</h3></div>
            <div className="mono" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--ink)' }}>{stats.totalInternships}</div>
            <p className="text-muted mt-16" style={{ fontSize: '0.85rem' }}>Total internships submitted by students across all departments.</p>
          </div>
        </div>
      </div>
    </>
  );
}
