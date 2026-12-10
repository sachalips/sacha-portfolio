'use client'
import { useEffect, useRef } from 'react'

/*
 * Hairline figures (@lucasmarkes/hairline), mounted the way the package's
 * bench mounts them: the kernel once, each figure as its own module, which
 * hands itself to window.hairline. The palette comes from the page's tokens
 * through the kernel's --hairline-* variables (globals.css).
 */

type Read = { textContent: string | null }
type Figure = {
  name: string
  means: string
  range: [number, number, number]
  mount: (host: { stage: HTMLElement; svg: SVGSVGElement; read: Read }, value: number) => { set: (v: number) => void; destroy: () => void }
}
type HLKernel = { mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement; inject: (root: Document) => void }
type Win = Window & { HL?: HLKernel; hairline?: (f: Figure) => void; __hairline?: Record<string, Promise<Figure>> }

const resolvers: Record<string, (f: Figure) => void> = {}
let kernel: Promise<void> | null = null

function loadKernel(): Promise<void> {
  const w = window as Win
  if (kernel) return kernel
  kernel = new Promise((resolve, reject) => {
    if (w.HL) return resolve()
    const s = document.createElement('script')
    s.src = '/hairline/kernel.js'
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('hairline kernel'))
    document.head.appendChild(s)
  })
  w.hairline = (f: Figure) => { resolvers[f.name]?.(f) }
  return kernel
}

function loadFigure(name: string): Promise<Figure> {
  const w = window as Win
  w.__hairline ??= {}
  w.__hairline[name] ??= loadKernel().then(
    () =>
      new Promise<Figure>((resolve, reject) => {
        resolvers[name] = resolve
        const s = document.createElement('script')
        s.type = 'module'
        s.src = `/hairline/${name}.js`
        s.onerror = () => reject(new Error(`hairline ${name}`))
        document.head.appendChild(s)
      }),
  )
  return w.__hairline[name]
}

export default function Hairline({ name, label }: { name: string; label: string }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const liveRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let handle: { destroy: () => void } | null = null
    let svgEl: SVGSVGElement | null = null
    let gone = false
    loadFigure(name)
      .then((fig) => {
        const stage = stageRef.current
        const w = window as Win
        if (gone || !stage || !w.HL) return
        w.HL.inject(document)
        const svg = w.HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage)
        svgEl = svg
        const read: Read = {
          get textContent() { return liveRef.current?.textContent ?? null },
          set textContent(v) { if (liveRef.current) liveRef.current.textContent = v === 'rest' ? '' : String(v ?? '') },
        }
        handle = fig.mount({ stage, svg, read }, fig.range[1])
      })
      .catch(() => {})
    return () => {
      gone = true
      handle?.destroy()
      svgEl?.remove()
    }
  }, [name])

  return (
    <div className="hairline">
      <div ref={stageRef} className="hairline__stage" data-hairline={name} role="img" aria-label={label} />
      <span ref={liveRef} className="visually-hidden" aria-live="polite" />
    </div>
  )
}
