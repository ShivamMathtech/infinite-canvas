import { useCallback, useEffect, useRef, useState } from "react";
import TopNavbar from "./TopNavbar";
import BottomBar from "./BottomBar";
import DrawingCanvas from "./DrawingCanvas";
import NotebookPane from "./NotebookPane";
import type { ShapeObject, ShapeType } from '../types/canvas'

type Props = {
  shapes: ShapeObject[];
  onShapesChange: (s: ShapeObject[]) => void;
};

export default function SplitWorkspace(props: Props) {
  const [shapeType, setShapeType] = useState<ShapeType>("rectangle");
  const [shapeColor, setShapeColor] = useState("#22c55e");
  const [zoom, setZoom] = useState(1);
  const [leftWidth, setLeftWidth] = useState(50);
  const dragRef = useRef(false);

  const onDown = useCallback(() => {
    dragRef.current = true;
  }, []);
  const onUp = useCallback(() => {
    dragRef.current = false;
  }, []);
  const onMove = useCallback((e: MouseEvent) => {
    if (!dragRef.current) return;
    const host = document.getElementById("split-host");
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setLeftWidth(Math.max(25, Math.min(75, pct)));
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [onMove, onUp]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#0b1220",
      }}
    >
      <div style={{ background: "#111827", color: "#e5e7eb" }}>
        <div style={{ padding: "6px 10px" }}>
          <TopNavbar
            shapeType={shapeType}
            onShapeTypeChange={setShapeType}
            shapeColor={shapeColor}
            onShapeColorChange={setShapeColor}
            onClear={() => props.onShapesChange([])}
          />
        </div>
      </div>
      <div
        id="split-host"
        style={{ flex: 1, position: "relative", display: "flex" }}
      >
        <div
          style={{
            width: `${leftWidth}%`,
            borderRight: "1px solid #1f2937",
            background: "#0b1220",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "96%",
              height: "96%",
              background: gridBg,
              borderRadius: 12,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
              }}
            >
              <DrawingCanvas
                width={900}
                height={600}
                shapes={props.shapes}
                onShapesChange={props.onShapesChange}
                shapeType={shapeType}
                shapeColor={shapeColor}
                strokeWidth={2}
                viewportScale={zoom}
              />
            </div>
          </div>
        </div>
        <div
          onMouseDown={onDown}
          style={{ width: 6, cursor: "col-resize", background: "transparent" }}
          aria-label="Resize"
        />
        <div style={{ flex: 1 }}>
          <NotebookPane />
        </div>
      </div>
      <BottomBar
        zoom={zoom}
        onZoomIn={() => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)))}
        onZoomOut={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
      />
    </div>
  );
}

const gridBg =
  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0) 0 0 / 24px 24px, " +
  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0) 0 0 / 6px 6px, " +
  "#0b1220";
