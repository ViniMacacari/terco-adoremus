import { ChangeDetectorRef } from '@angular/core'

/**
 * Aplica uma mudança de layout com animação (View Transitions): os elementos com
 * view-transition-name deslizam e mudam de tamanho até o novo estado em vez de pular.
 * Onde o navegador não tem suporte (ou no servidor), a mudança é aplicada direto.
 */
export function runViewTransition(update: () => void, cdr: ChangeDetectorRef): void {
  const doc = typeof document !== 'undefined' ? (document as any) : null
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (!doc?.startViewTransition || reducedMotion) {
    update()
    return
  }

  doc.startViewTransition(() => {
    update()
    cdr.detectChanges()
  })
}
