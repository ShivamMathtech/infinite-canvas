import type { ShapeType } from "../types/canvas";

type Props = {
  shapeType: ShapeType;
  onShapeTypeChange: (t: ShapeType) => void;
  shapeColor: string;
  onShapeColorChange: (hex: string) => void;
  onClear: () => void;
};

export default function TopNavbar(props: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: 8,
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <label>
        Shape
        <select
          value={props.shapeType}
          onChange={(e) => props.onShapeTypeChange(e.target.value as ShapeType)}
          style={{ marginLeft: 8 }}
        >
          <option value="rectangle">Rectangle</option>
          <option value="circle">Circle</option>
          <option value="line">Line</option>
          <option value="arrow">Arrow</option>
          <option value="triangle">Triangle</option>
          <option value="star">Star</option>
        </select>
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        Shape color
        <input
          type="color"
          value={props.shapeColor}
          onChange={(e) => props.onShapeColorChange(e.target.value)}
          aria-label="Shape color"
        />
      </label>
      <button onClick={props.onClear}>Clear</button>
    </div>
  );
}
