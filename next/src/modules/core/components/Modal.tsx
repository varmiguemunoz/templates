'use client'

import { type ReactNode, useId } from 'react'
import { createPortal } from 'react-dom'
import { LuX } from 'react-icons/lu'
import { useIsClient } from '@/modules/core/hooks/useIsClient'
import { useModalDialog } from '@/modules/core/hooks/useModalDialog'
import { useT } from '@/modules/core/lib/LocaleProvider'
import { getOverlayRoot } from '@/modules/core/lib/overlay-root'
import { coreMessages } from '@/modules/core/messages'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const t = useT(coreMessages)
  const titleId = useId()
  const isClient = useIsClient()
  const { dialogRef, closeWhenClickingOutside } = useModalDialog(isOpen, onClose)

  if (!isClient) return null

  const dialog = (
    <dialog
      ref={dialogRef}
      className="overlay overlay-modal"
      aria-labelledby={titleId}
      closedby="any"
      onClose={onClose}
      onClick={closeWhenClickingOutside}
    >
      <div className="rounded-ui border border-line bg-surface p-6 shadow-[0_12px_40px_var(--app-shadow-color)]">
        <div className="flex items-start justify-between gap-4">
          <h1 id={titleId} className="title-display text-section-title">
            {title}
          </h1>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="-m-1 rounded-ui p-1 text-muted hover:bg-sunken hover:text-ink"
          >
            <LuX aria-hidden className="size-5" />
          </button>
        </div>
        <div className="mt-3">{children}</div>
      </div>
    </dialog>
  )

  return createPortal(dialog, getOverlayRoot())
}
