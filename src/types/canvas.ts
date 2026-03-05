export type ShapeType = 'rectangle' | 'circle' | 'line' | 'arrow' | 'triangle' | 'star'
export type Point = { x: number; y: number }
export type ShapeObject = {
  id: string
  type: ShapeType
  x: number
  y: number
  w: number
  h: number
  strokeWidth: number
  color: string
  points?: Point[]
}
