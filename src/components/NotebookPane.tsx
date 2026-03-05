export default function NotebookPane() {
  return (
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
      <div style={{ width: '80%', maxWidth: 520, background: '#ffffff', borderRadius: 12, padding: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 8 }}>Your notes will appear here</div>
        <div style={{ color: '#6b7280' }}>Write on the canvas and click Convert. Drag graphs here to embed them.</div>
      </div>
    </div>
  )
}
