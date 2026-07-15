export default function EmptyState({ glyph = '—', title, message, action }) {
  return (
    <div className="empty-state">
      <div className="glyph">{glyph}</div>
      <h3 style={{ fontSize: '0.95rem', marginBottom: 6 }}>{title}</h3>
      <p style={{ fontSize: '0.84rem' }}>{message}</p>
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}
