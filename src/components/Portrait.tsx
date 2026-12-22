import { useEffect, useRef } from 'react'
import avatar from '../assets/avatar.jpg'

const GRID = 64

interface Cell {
  x: number
  y: number
  size: number
  color: string
  delay: number
}

function sample(image: HTMLImageElement, dark: boolean): Cell[] {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = GRID
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, 0, 0, GRID, GRID)
  const { data } = context.getImageData(0, 0, GRID, GRID)
  const lightAt = (i: number) => {
    const [r, g, b] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]]
    return (Math.max(r, g, b) * 0.7 + (r + g + b) * 0.1) / 255
  }

  // The background is whatever dark can be reached from the top and the sides.
  const outside = new Uint8Array(GRID * GRID)
  const queue: number[] = []
  const visit = (x: number, y: number) => {
    const i = y * GRID + x
    if (x < 0 || y < 0 || x >= GRID || y >= GRID || outside[i] || lightAt(i) > 0.12) return
    outside[i] = 1
    queue.push(i)
  }
  for (let n = 0; n < GRID; n++) {
    visit(n, 0)
    visit(0, n)
    visit(GRID - 1, n)
  }
  for (let i = queue.pop(); i !== undefined; i = queue.pop()) {
    const [x, y] = [i % GRID, Math.floor(i / GRID)]
    visit(x + 1, y)
    visit(x - 1, y)
    visit(x, y + 1)
    visit(x, y - 1)
  }

  const cells: Cell[] = []
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const i = y * GRID + x
      const light = lightAt(i)
      if (dark ? light < 0.11 : outside[i]) continue
      const [r, g, b] = [data[i * 4] / 255, data[i * 4 + 1] / 255, data[i * 4 + 2] / 255]
      const peak = Math.max(r, g, b, 0.01)
      // Size carries the brightness. On light paper the colors need more depth, and small ink dots hold the shadows.
      const shadow = !dark && light < 0.14
      const target = dark ? 0.55 + peak * 0.45 : 0.86
      const saturation = dark ? 1.25 : 1.5
      const mean = (r + g + b) / 3
      const tone = (c: number) => Math.round(255 * Math.min(1, Math.max(0, ((mean + (c - mean) * saturation) / peak) * target)))
      cells.push({
        x,
        y,
        size: shadow ? 0.28 : Math.min(0.94, Math.pow((light - 0.05) * 1.35, 0.62)),
        color: shadow ? '#27306b' : `rgb(${tone(r)} ${tone(g)} ${tone(b)})`,
        // The photo is lit blue from the left and red from the right. Both lights come on in turn.
        delay: b > r ? (x / GRID) * 380 : 260 + (1 - x / GRID) * 520,
      })
    }
  }
  return cells
}

export default function Portrait({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const shown = useRef(false)

  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let cells: Cell[] = []
    let frame = 0
    let start = 0
    let intro = !shown.current && !still
    let pull = 0
    let wanted = 0
    const pointer = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }

    const draw = (now: number) => {
      frame = 0
      start ||= now
      const elapsed = now - start
      pull += (wanted - pull) * 0.14
      eased.x += (pointer.x - eased.x) * 0.22
      eased.y += (pointer.y - eased.y) * 0.22
      const unit = canvas.width / GRID
      context.clearRect(0, 0, canvas.width, canvas.height)
      for (const cell of cells) {
        let scale = cell.size
        if (intro) {
          const t = Math.min(1, Math.max(0, (elapsed - cell.delay) / 420))
          scale *= 1 - Math.pow(1 - t, 3)
        }
        let cx = cell.x + 0.5
        let cy = cell.y + 0.5
        if (pull > 0.004) {
          const dx = cx - eased.x
          const dy = cy - eased.y
          const distance = Math.hypot(dx, dy)
          const force = Math.max(0, 1 - distance / 11) ** 2 * pull
          cx += (dx / (distance || 1)) * force * 2.6
          cy += (dy / (distance || 1)) * force * 2.6
          scale *= 1 - force * 0.55
        }
        const side = scale * unit
        if (side < 0.4) continue
        context.fillStyle = cell.color
        context.fillRect(cx * unit - side / 2, cy * unit - side / 2, side, side)
      }
      if (intro && elapsed > 1250) {
        intro = false
        shown.current = true
      }
      const moving = Math.abs(wanted - pull) > 0.004 || (pull > 0.004 && Math.hypot(pointer.x - eased.x, pointer.y - eased.y) > 0.02)
      if (intro || moving) request()
    }
    const request = () => {
      frame ||= requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(() => {
      const side = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))
      if (canvas.width !== side) canvas.width = canvas.height = side
      request()
    })
    const move = (e: PointerEvent) => {
      if (still || e.pointerType === 'touch') return
      const box = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - box.left) / box.width) * GRID
      pointer.y = ((e.clientY - box.top) / box.height) * GRID
      if (!wanted) Object.assign(eased, pointer)
      wanted = 1
      request()
    }
    const leave = () => {
      wanted = 0
      request()
    }

    let live = true
    const image = new Image()
    image.src = avatar
    void image.decode().then(() => {
      if (!live) return
      cells = sample(image, dark)
      resize.observe(canvas)
    })
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      live = false
      cancelAnimationFrame(frame)
      resize.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [dark])

  return <canvas className="portrait" ref={ref} role="img" aria-label="Portrait of Florian Schwarz in profile" />
}
