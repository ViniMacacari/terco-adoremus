import { AfterViewInit, Directive, ElementRef, Inject, Input, OnDestroy, PLATFORM_ID } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'

/**
 * Revela o elemento com fade + subida quando ele entra na tela.
 * Uso: <div appReveal> ou <div [appReveal]="150"> (atraso em ms).
 * Elementos já visíveis no carregamento não são escondidos, para não piscar após o prerender.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  @Input('appReveal') delay: number | string = 0

  private observer?: IntersectionObserver
  private timer?: ReturnType<typeof setTimeout>

  constructor(
    private el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const element = this.el.nativeElement
    if (element.getBoundingClientRect().top < window.innerHeight) {
      return
    }

    const delay = Number(this.delay) || 0
    element.classList.add('reveal')
    element.style.transitionDelay = `${delay}ms`

    this.observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) {
        return
      }

      this.observer?.disconnect()
      element.classList.add('reveal--in')

      // Limpa as classes ao final para não interferir nas transições de hover do elemento
      this.timer = setTimeout(() => {
        element.classList.remove('reveal', 'reveal--in')
        element.style.transitionDelay = ''
      }, delay + 1000)
    }, { threshold: 0.12 })

    this.observer.observe(element)
  }

  ngOnDestroy(): void {
    this.observer?.disconnect()
    clearTimeout(this.timer)
  }
}
