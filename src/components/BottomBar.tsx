type Props = {
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
}

export default function BottomBar(props: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderTop: '1px solid #1f2937', background: '#0b1220', color: '#cbd5e1' }}>
      <div style={{ display: 'flex', gap: 8 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={props.onZoomOut} style={btnStyle}>-</button>
        <span style={{ minWidth: 52, textAlign: 'center' }}>{Math.round(props.zoom * 100)}%</span>
        <button onClick={props.onZoomIn} style={btnStyle}>+</button>
      </div>
      <div style={{ display: 'flex', gap: 8 }} />
    </div>
  )
}

const btnStyle: React.CSSProperties = { padding: '6px 10px', background: '#111827', color: '#e5e7eb', border: '1px solid #374151', borderRadius: 6 }
