import { useEffect, useMemo, useRef, useState } from 'react'
import type { Point, ShapeObject, ShapeType } from '../types/canvas'

type Props = {
  width?: number;
  height?: number;
  shapes: ShapeObject[];
  onShapesChange: (s: ShapeObject[]) => void;
  shapeType: ShapeType;
  shapeColor: string;
  strokeWidth?: number;
  viewportScale?: number;
};

export default function DrawingCanvas(props: Props) {
  const { width = 900, height = 600 } = props;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dragStart, setDragStart] = useState<Point | null>(null);
  const [preview, setPreview] = useState<ShapeObject | null>(null);

  const deviceScale = useMemo(() => window.devicePixelRatio || 1, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = Math.floor(width * deviceScale);
    canvas.height = Math.floor(height * deviceScale);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(deviceScale, deviceScale);
  }, [width, height, deviceScale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const all = preview ? [...props.shapes, preview] : props.shapes;
    for (const s of all) {
      drawShape(ctx, s);
    }
  }, [props.shapes, preview, width, height]);

  function getBounds(a: Point, b: Point) {
    const x = Math.min(a.x, b.x);
    const y = Math.min(a.y, b.y);
    const w = Math.abs(a.x - b.x);
    const h = Math.abs(a.y - b.y);
    return { x, y, w, h };
  }

  function handlePointerDown(e: React.PointerEvent) {
    const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
    const sx = props.viewportScale ?? 1;
    const p = {
      x: (e.clientX - rect.left) / sx,
      y: (e.clientY - rect.top) / sx,
    };
    setDragStart(p);
    setPreview(null);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragStart) return;
    const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
    const sx = props.viewportScale ?? 1;
    const p = {
      x: (e.clientX - rect.left) / sx,
      y: (e.clientY - rect.top) / sx,
    };
    const b = getBounds(dragStart, p);
    const base: ShapeObject = {
      id: "preview",
      type: props.shapeType,
      x: b.x,
      y: b.y,
      w: b.w,
      h: b.h,
      strokeWidth: props.strokeWidth ?? 2,
      color: props.shapeColor,
    };
    if (props.shapeType === "line" || props.shapeType === "arrow") {
      base.points = [dragStart, p];
    }
    setPreview(base);
  }

  function handlePointerUp() {
    if (!dragStart || !preview) {
      setDragStart(null);
      setPreview(null);
      return;
    }
    const next = { ...preview, id: crypto.randomUUID() };
    props.onShapesChange([...props.shapes, next]);
    setDragStart(null);
    setPreview(null);
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{ touchAction: "none", background: "#ffffff" }}
    />
  );
}

function drawShape(ctx: CanvasRenderingContext2D, s: ShapeObject) {
  ctx.save();
  ctx.lineWidth = s.strokeWidth;
  ctx.strokeStyle = s.color;
  ctx.fillStyle = "transparent";
  if (s.type === "rectangle") {
    ctx.strokeRect(s.x, s.y, s.w, s.h);
  } else if (s.type === "circle") {
    const cx = s.x + s.w / 2;
    const cy = s.y + s.h / 2;
    const r = Math.sqrt((s.w * s.w + s.h * s.h) / 4);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  } else if (s.type === "line") {
    if (!s.points || s.points.length < 2) {
      ctx.restore();
      return;
    }
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    ctx.lineTo(s.points[1].x, s.points[1].y);
    ctx.stroke();
  } else if (s.type === "arrow") {
    if (!s.points || s.points.length < 2) {
      ctx.restore();
      return;
    }
    const a = s.points[0];
    const b = s.points[1];
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const len = 10 + s.strokeWidth * 2;
    const left = {
      x: b.x - len * Math.cos(angle - Math.PI / 6),
      y: b.y - len * Math.sin(angle - Math.PI / 6),
    };
    const right = {
      x: b.x - len * Math.cos(angle + Math.PI / 6),
      y: b.y - len * Math.sin(angle + Math.PI / 6),
    };
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(left.x, left.y);
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(right.x, right.y);
    ctx.stroke();
  } else if (s.type === "triangle") {
    const p1 = { x: s.x + s.w / 2, y: s.y };
    const p2 = { x: s.x, y: s.y + s.h };
    const p3 = { x: s.x + s.w, y: s.y + s.h };
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.stroke();
  } else if (s.type === "star") {
    const cx = s.x + s.w / 2;
    const cy = s.y + s.h / 2;
    const outer = Math.max(s.w, s.h) / 2;
    const inner = outer / 2.5;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const px = cx + r * Math.cos(a);
      const py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}
