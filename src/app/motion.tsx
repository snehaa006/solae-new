import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useUI } from '@/app/ui'
import { Line } from '@/components/ui/slide-line'
import { installSfx, onSoundChange, setSoundOn, sfx, soundOn } from '@/lib/sfx'

/** Page-wide sound after DZ Commune: the click sounds, and a rise or fall in pitch
 *  as a drawer or the menu opens and closes. The pointer stays the system cursor. */
export function Motion() {
  const { anyOverlay } = useUI()
  const was = useRef(anyOverlay)

  useEffect(() => installSfx(), [])

  useEffect(() => {
    if (was.current === anyOverlay) return
    was.current = anyOverlay
    sfx(anyOverlay ? 'transition_up' : 'transition_down')
  }, [anyOverlay])

  return null
}

/** Sound on / off, as on DZ: remembered on this device */
export function SoundToggle() {
  const on = useSyncExternalStore(onSoundChange, soundOn, () => true)
  return (
    <button type="button" className="slink" aria-pressed={on} data-sfx="none" onClick={() => setSoundOn(!on)}>
      {on ? 'Sound on' : 'Sound off'}
      <Line />
    </button>
  )
}

/** DZ's text roll: on hover the word slides up and an identical copy rises in from below */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>
        {children}
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}
