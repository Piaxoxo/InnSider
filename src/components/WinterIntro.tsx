import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Pause } from '../lib/pause'
import { prefersReducedMotion } from '../lib/useReducedMotion'
import './winter-intro.css'

/**
 * Der Auftakt während einer Schließzeit.
 *
 * Er tritt an die Stelle des gewöhnlichen Vorhangs, statt sich dahinter zu
 * stellen: zwei Vorhänge nacheinander wären sieben Sekunden, bevor ein Gast das
 * Lokal zu sehen bekommt. Während der Pause ist die Pause der Auftakt.
 *
 * Das große Wort wird nicht gesetzt, sondern aus Staub zusammengetragen.
 * Zweitausend Goldstäubchen beginnen verstreut über dem Raum, treiben wie der
 * Staub im Kerzenlicht und finden über anderthalb Sekunden ihren Platz auf den
 * Buchstaben — das Wort gerinnt aus der Luft. Danach bleibt ein leises
 * Schwingen und Funkeln, damit es nie eingefroren dasteht; beim Abgang lösen
 * sie sich wieder und steigen auf.
 *
 * Bewusst auf einer flachen Zeichenfläche und nicht in 3D: die Atmosphäre im
 * Hintergrund belegt den Grafikchip schon ganz, und ein zweiter solcher
 * Bereich ist auf Telefonen genau die Stelle, an der es stockt. Zweitausend
 * Punkte kosten hier fast nichts und sehen in dieser Größe gleich aus.
 */

/** Dieselben Töne wie der Staub im Raum (`DustField`), damit es derselbe ist. */
const TINTS: ReadonlyArray<readonly [number, number, number]> = [
  [201, 169, 106], // --gold
  [217, 189, 134], // --gold-bright
  [224, 164, 88], // --amber
]

interface Mote {
  /** Ziel: wo der Buchstabe liegt. */
  tx: number
  ty: number
  /** Start: irgendwo im Raum außerhalb des Wortes. */
  sx: number
  sy: number
  seed: number
  size: number
  tint: number
  delay: number
}

export function WinterIntro({ pause, onDone }: { pause: Pause; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)
  /** Der Abgang hat zwei Teile: erst lösen sich Staub und Zeilen, dann hebt
      sich die Fläche. Ohne das Verblassen bliebe die Zeile einen Moment allein
      über der leeren Stelle stehen, an der eben noch das Wort stand. */
  const [out, setOut] = useState(false)
  /**
   * Die Zeilen treten erst auf, wenn der Staub zu fliegen beginnt.
   *
   * Sie hingen vorher an der Einblendung des Bauteils, der Staub am Eintreffen
   * der Schriften und am ersten Bildtakt — auf einem langsamen Gerät stand
   * dann die Zeile schon da, bevor das Wort zu entstehen anfing. Ein Schalter
   * für beides, und die Reihenfolge stimmt überall.
   */
  const [started, setStarted] = useState(() => prefersReducedMotion())
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const releasing = useRef(false)
  const reduced = prefersReducedMotion()

  /**
   * Abgang: erst lösen sich die Stäubchen, dann hebt sich die Fläche. Mehrfach
   * auslösbar ist er nicht — Klick, Esc und Scrollen zielen alle hierher.
   */
  const close = useCallback(() => {
    if (releasing.current) return
    releasing.current = true
    setOut(true)
    window.setTimeout(() => setLeaving(true), reduced ? 120 : 520)
  }, [reduced])

  /**
   * Von selbst weiter — aber erst, wenn das Wort zu entstehen begonnen hat.
   *
   * Die Uhr lief vorher ab dem Einhängen, der Staub beginnt jedoch erst, wenn
   * die Schriften eingetroffen sind. Bei langsamer Leitung löste sich das Wort
   * dadurch auf, bevor es fertig war. Dazu eine Notbremse: hängt der Beginn
   * aus irgendeinem Grund ganz, steht der Gast nicht ewig vor dem Vorhang.
   */
  useEffect(() => {
    const cap = window.setTimeout(close, 9000)
    if (!started) return () => window.clearTimeout(cap)
    const auto = window.setTimeout(close, reduced ? 2400 : 4400)
    return () => {
      window.clearTimeout(cap)
      window.clearTimeout(auto)
    }
  }, [started, close, reduced])

  // Auf jeden Wunsch des Gastes hin sofort.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', close, { passive: true })
    window.addEventListener('touchmove', close, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', close)
      window.removeEventListener('touchmove', close)
    }
  }, [close, reduced])

  // Das Wort aus Staub.
  useEffect(() => {
    if (reduced) return
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return

    let raf = 0
    let cancelled = false
    let motes: Mote[] = []
    let dpr = 1
    let w = 0
    let h = 0
    let started = 0
    let released: number | null = null

    const sprites = TINTS.map(([r, g, b]) => sprite(r, g, b))

    /**
     * Die Buchstaben werden einmal unsichtbar gesetzt, abgelesen und dann
     * verworfen — übrig bleiben die Koordinaten, auf denen Staub liegen soll.
     */
    const build = () => {
      w = el.clientWidth
      h = el.clientHeight
      if (!w || !h) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = el.width
      off.height = el.height
      const o = off.getContext('2d')
      if (!o) return
      o.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Die Fläche liegt über dem ganzen Raum, damit der Staub von weit her
      // kommen kann — wo das Wort steht, sagt der Platzhalter im Satzspiegel.
      const box = stage.current?.getBoundingClientRect()
      const cx = box ? box.left + box.width / 2 : w / 2
      const cy = box ? box.top + box.height / 2 : h / 2
      const room = box ? box.width : w
      const tall = box ? box.height : h * 0.2

      // So groß wie der Platz es zulässt, aber nie breiter als er.
      const family = "'Fraunces', 'Cormorant Garamond', Georgia, serif"
      let size = Math.min(tall * 0.92, room * 0.3)
      o.font = `400 ${size}px ${family}`
      const width = o.measureText(pause.title).width
      const fit = (room * 0.94) / width
      if (fit < 1) {
        size *= fit
        o.font = `400 ${size}px ${family}`
      }
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      o.fillStyle = '#fff'
      o.fillText(pause.title, cx, cy)

      // Abgelesen wird in Bildschirmpunkten, nicht in Gerätepunkten: sonst
      // trüge ein feiner Bildschirm viermal so viel Staub wie ein grober.
      const step = Math.max(1, Math.round(dpr * (w < 600 ? 2 : 1)))
      const data = o.getImageData(0, 0, off.width, off.height).data
      const found: Array<[number, number]> = []
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 120) found.push([x / dpr, y / dpr])
        }
      }

      // Dicht genug, dass das Wort aus Blattgold wirkt und nicht aus einem
      // gestrichelten Umriss — auf dem Telefon weniger, weil dort jedes
      // Stäubchen am Bildtakt zieht.
      const max = w < 600 ? 2200 : 5200
      const take = Math.max(1, Math.ceil(found.length / max))
      const kept = found.filter((_, i) => i % take === 0)

      // Der Versatz läuft über die Breite des Wortes, nicht über die des
      // Raumes — sonst setzen bei mittig stehendem Wort alle fast gleichzeitig
      // an und das Lesen von links nach rechts geht verloren.
      let minX = Infinity
      let maxX = -Infinity
      for (const [x] of kept) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
      }
      const span = Math.max(1, maxX - minX)

      motes = kept
        .map(([tx, ty], i) => {
          // Verstreut über den Raum, aber innerhalb davon: was außerhalb
          // startet, ist bis kurz vor dem Ziel nicht zu sehen, und dann fehlt
          // genau das Bild, um das es geht.
          const a = rand(i, 1) * Math.PI * 2
          const spread = 0.28 + rand(i, 2) * 0.58
          return {
            tx,
            ty,
            sx: cx + Math.cos(a) * spread * w * 0.92,
            sy: cy + Math.sin(a) * spread * h * 0.92,
            seed: rand(i, 3),
            size: 2.2 + rand(i, 4) * 3,
            tint: i % sprites.length,
            // Von links nach rechts, wie man liest.
            delay: ((tx - minX) / span) * 0.45 + rand(i, 5) * 0.18,
          }
        })
    }

    const frame = (now: number) => {
      if (cancelled) return
      if (!started) started = now
      const t = (now - started) / 1000
      if (releasing.current && released === null) released = t
      const gone = released === null ? 0 : t - released

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      for (const m of motes) {
        const p = clamp((t - m.delay) / 1.5)
        const e = 1 - Math.pow(1 - p, 3)

        // Es schwingt und funkelt durchgehend — vorher ist es Staub im Raum,
        // nachher ein Wort, das nicht gedruckt dasteht. Schwach sichtbar ist
        // es von Anfang an, sonst erschiene der Schwarm aus dem Nichts.
        const sway = 0.6 + e * 0.9
        let x = m.sx + (m.tx - m.sx) * e + Math.sin(t * 0.8 + m.seed * 6.28) * sway
        let y = m.sy + (m.ty - m.sy) * e + Math.cos(t * 0.6 + m.seed * 6.28) * sway
        let alpha =
          (0.25 + 0.75 * e) * (0.62 + 0.38 * Math.sin(t * (1 + m.seed * 2) + m.seed * 30))

        if (gone > 0) {
          // Lösen und aufsteigen — dieselbe Richtung wie der Staub im Raum.
          y -= gone * gone * (40 + m.seed * 70)
          x += Math.sin(m.seed * 6.28) * gone * 14
          alpha *= Math.max(0, 1 - gone / 0.9)
        }
        if (alpha <= 0.01) continue

        ctx.globalAlpha = Math.min(alpha, 1)
        const s = m.size
        ctx.drawImage(sprites[m.tint], x - s / 2, y - s / 2, s, s)
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      raf = requestAnimationFrame(frame)
    }

    // Erst wenn die Schriften da sind — sonst trägt der Staub die Form der
    // Ersatzschrift und das Wort sieht nach dem Neuladen anders aus. Lässt die
    // Leitung auf sich warten, wird nach zweieinhalb Sekunden trotzdem
    // angefangen: ein Wort in der Ersatzschrift ist besser als keines.
    let ran = false
    const begin = () => {
      if (cancelled || ran) return
      ran = true
      build()
      setStarted(true)
      raf = requestAnimationFrame(frame)
    }
    const waited = window.setTimeout(begin, 2500)
    if (document.fonts?.ready) void document.fonts.ready.then(begin)
    else begin()

    // Nur auf echte Breitenwechsel reagieren: auf dem Telefon meldet schon das
    // Ein- und Ausblenden der Adressleiste eine neue Größe, und ein Neuaufbau
    // mitten im Flug sähe aus wie ein Fehler.
    let last = el.clientWidth
    const onResize = () => {
      if (releasing.current || Math.abs(el.clientWidth - last) < 40) return
      last = el.clientWidth
      build()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.clearTimeout(waited)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [pause.title, reduced])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!leaving && (
        <motion.div
          className={`winter ${started ? 'is-running' : ''} ${out ? 'is-out' : ''}`}
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: reduced ? 0.3 : 1.1, ease: [0.76, 0, 0.24, 1] }}
          onClick={close}
        >
          {/* Über dem ganzen Raum, nicht nur über der Zeile: der Staub soll von
              weit her kommen. Wo er sich sammelt, sagt der leere Platz im
              Satzspiegel darunter. */}
          {!reduced && <canvas ref={canvas} className="winter__canvas" aria-hidden="true" />}

          <div className="winter__inner">
            <span className="winter__overline">Wien — Meidling</span>

            <div className="winter__stage" ref={stage}>
              {reduced ? (
                <h1 className="winter__title">{pause.title}</h1>
              ) : (
                /* Für Vorlesegeräte und Suchmaschinen steht das Wort auch
                   wirklich da, nicht nur als Staub auf einer Fläche. */
                <h1 className="winter__title visually-hidden">{pause.title}</h1>
              )}
            </div>

            <p className="winter__line">{pause.line}</p>
            <span className="winter__rule" aria-hidden="true" />

            <button className="winter__skip" type="button" onClick={close}>
              {pause.skip}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Ein weiches Stäubchen, einmal gezeichnet und tausendfach gesetzt. */
function sprite(r: number, g: number, b: number): HTMLCanvasElement {
  const s = 24
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const x = c.getContext('2d')
  if (x) {
    const grad = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
    grad.addColorStop(0, `rgba(${r},${g},${b},1)`)
    grad.addColorStop(0.35, `rgba(${r},${g},${b},0.5)`)
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
    x.fillStyle = grad
    x.fillRect(0, 0, s, s)
  }
  return c
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

/** Fest verdrahteter Zufall: nach dem Neuladen liegt derselbe Staub. */
function rand(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}
