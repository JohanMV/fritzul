import { useLayoutEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'

export function Dialog({ title, onClose, children, drawer = false }: {
  title: string
  onClose: () => void
  children: ReactNode
  drawer?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const address = window.location.href
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-dialog-focus]')?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (trigger?.isConnected) requestAnimationFrame(() => {
        if (window.location.href === address && !document.querySelector('dialog[open]')) trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  return (
    <dialog
      ref={ref} className={drawer ? 'dialog drawer' : 'dialog'} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <m.div className="dialog-inner"
        initial={reducedMotion ? false : drawer ? { x: '100%' } : { opacity: 0, y: 12 }}
        animate={drawer ? { x: 0 } : { opacity: 1, y: 0 }}
        exit={reducedMotion ? {} : drawer ? { x: '100%' } : { opacity: 0, y: 8 }}
        transition={{ duration: reducedMotion ? 0 : .28, ease: [.19, 1, .22, 1] }}
      >
        <div className="dialog-heading">
          <h2 id={titleId}>{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label="Cerrar" type="button"><X size={22} /></button>
        </div>
        <div className="dialog-content">{children}</div>
      </m.div>
    </dialog>
  )
}
