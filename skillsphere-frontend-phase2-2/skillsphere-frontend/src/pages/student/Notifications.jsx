import { useEffect, useState } from 'react';
import PageHeader from '../../layouts/PageHeader';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { studentApi } from '../../services/endpoints';
import { formatDate } from '../../utils/format';

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    studentApi.getNotifications().then((res) => setItems(res.data.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleRead = async (id) => {
    await studentApi.markNotificationRead(id);
    load();
  };

  return (
    <>
      <PageHeader title="Notifications" subtitle="Updates on your certificates, projects, and announcements." />
      <div className="page-content">
        {loading ? <Loading /> : items.length === 0 ? (
          <EmptyState glyph="○" title="No notifications yet" message="You'll see approvals and announcements here." />
        ) : (
          <div className="card">
            {items.map((n, idx) => (
              <div
                key={n.id}
                onClick={() => !n.read && handleRead(n.id)}
                style={{
                  padding: '16px 20px',
                  borderBottom: idx === items.length - 1 ? 'none' : '1px solid var(--hairline)',
                  cursor: n.read ? 'default' : 'pointer',
                  background: n.read ? 'transparent' : '#FBF6EA',
                }}
              >
                <div className="flex-between">
                  <strong style={{ fontSize: '0.9rem' }}>{n.title}</strong>
                  <span className="text-muted mono" style={{ fontSize: '0.72rem' }}>{formatDate(n.createdAt)}</span>
                </div>
                <p className="text-muted mt-16" style={{ fontSize: '0.85rem', marginTop: 4 }}>{n.message}</p>
                {!n.read && <span className="badge badge-pending mt-16" style={{ marginTop: 8 }}>New — tap to mark read</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
