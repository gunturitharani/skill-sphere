import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import ReadinessLadder from '../../components/ReadinessLadder';
import { studentApi } from '../../services/endpoints';

export default function PlacementReadiness() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentApi.getPlacementReadiness().then((res) => setData(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Calculating your readiness…" />;

  return (
    <>
      <PageHeader title="Placement Readiness" subtitle="A rule-based score from your skills, certificates, projects, internships and CGPA." />
      <div className="page-content">
        <div className="grid grid-2">
          <div className="card card-pad">
            <div className="card-header"><h3>Overall score</h3></div>
            <div className="mono" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--ink)' }}>
              {data.overallScore}<span style={{ fontSize: '1.2rem', color: 'var(--slate-muted)' }}>/100</span>
            </div>
            <ReadinessLadder score={data.overallScore} />
          </div>

          <div className="card card-pad">
            <div className="card-header"><h3>Strengths</h3></div>
            {data.strengths.length === 0 ? <p className="text-muted" style={{ fontSize: '0.85rem' }}>Keep building your profile to unlock strengths.</p> : (
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                {data.strengths.map((s, i) => <li key={i} style={{ fontSize: '0.86rem', marginBottom: 8, color: 'var(--teal)' }}>{s}</li>)}
              </ul>
            )}
          </div>
        </div>

        <div className="grid grid-2 mt-16">
          <div className="card card-pad">
            <div className="card-header"><h3>Areas to improve</h3></div>
            {data.weaknesses.length === 0 ? <p className="text-muted" style={{ fontSize: '0.85rem' }}>No major gaps detected.</p> : (
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                {data.weaknesses.map((w, i) => <li key={i} style={{ fontSize: '0.86rem', marginBottom: 8, color: 'var(--rust)' }}>{w}</li>)}
              </ul>
            )}
          </div>
          <div className="card card-pad">
            <div className="card-header"><h3>Suggestions</h3></div>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              {data.suggestions.map((s, i) => <li key={i} style={{ fontSize: '0.86rem', marginBottom: 8 }}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
