import { useEffect, useState } from 'react'
import { pause, type Pause } from '../content/site'
import { viennaNow } from './vienna'

/**
 * Gilt die Schließzeit gerade noch?
 *
 * Dieselbe Mechanik wie beim Mittagsaushang: gerechnet wird in Wiener Zeit, und
 * es wird mitgelaufen statt einmalig entschieden. Wer die Seite über
 * Mitternacht hinweg offen hat, verliert den Hinweis binnen einer Minute —
 * ohne neu zu laden, ohne dass jemand an dem Tag etwas veröffentlichen müsste.
 *
 * `until` ist der erste Tag, an dem wieder aufgesperrt wird. Er zählt also
 * selbst schon nicht mehr zur Pause: am 11. Jänner um 00:00 ist sie vorbei.
 */

export type { Pause }

/**
 * Ohne Wiener Uhr wird auf die Uhr des Geräts ausgewichen — anders als beim
 * Mittagsaushang, der dann lieber schweigt.
 *
 * Der Grund ist das Risiko auf der anderen Seite: Ein Hinweis, der zu lange
 * hängt, kostet den Gast einen Blick aufs Datum, das ohnehin im Satz steht.
 * Ein Hinweis, der gar nicht erscheint, schickt ihn vor eine verschlossene
 * Tür. Um einen Tag kann die Gerätezeitzone danebenliegen, um Monate nicht.
 */
function todayInVienna(): string {
  const now = viennaNow()
  if (now) return now.date
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Null, wenn keine Pause hinterlegt ist oder ihr Stichtag erreicht wurde. */
export function currentPause(): Pause | null {
  if (!pause) return null
  return todayInVienna() >= pause.until ? null : pause
}

/** Dasselbe, mitlaufend. Einmal pro Minute genügt. */
export function usePause(): Pause | null {
  const [now, setNow] = useState(currentPause)

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = currentPause()
      setNow((prev) => (prev === next ? prev : next))
    }, 60_000)
    return () => window.clearInterval(id)
  }, [])

  return now
}
