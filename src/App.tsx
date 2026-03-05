import { useEffect, useState } from 'react'
import './App.css'
import SplitWorkspace from './components/SplitWorkspace'
import type { ShapeObject } from './types/canvas'
import { loadShapes, saveShapes } from './storage/shapesDb'

function App() {
  const [shapes, setShapes] = useState<ShapeObject[]>([])
  const storageKey = 'default-canvas'

  useEffect(() => {
    let mounted = true
    loadShapes<ShapeObject[]>(storageKey).then((s) => {
      if (mounted && s) setShapes(s)
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      saveShapes(storageKey, shapes)
    }, 200)
    return () => clearTimeout(t)
  }, [shapes])

  return <SplitWorkspace shapes={shapes} onShapesChange={setShapes} />
}

export default App
