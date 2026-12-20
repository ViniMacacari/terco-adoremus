import { ChangeDetectorRef, Component, Input, OnChanges, OnDestroy } from '@angular/core'

export interface Passo {
  // id do elemento da página para onde o passo leva
  id: string
  rotulo: string
}

/**
 * Faixa com os passos da oração (início, cada mistério, fim).
 * Fica presa no topo, leva até cada parte e destaca a que está na tela.
 */
@Component({
  selector: 'app-passos',
  standalone: true,
  imports: [],
  templateUrl: './passos.component.html',
  styleUrl: './passos.component.scss'
})
export class PassosComponent implements OnChanges, OnDestroy {
  @Input() passos: Passo[] = []

  ativo = ''

  private observador?: IntersectionObserver
  private espera?: ReturnType<typeof setTimeout>

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnChanges(): void {
    this.ativo = this.passos[0]?.id || ''

    // Espera as seções existirem na tela para acompanhar a rolagem
    clearTimeout(this.espera)
    this.espera = setTimeout(() => this.observar(), 100)
  }

  ngOnDestroy(): void {
    clearTimeout(this.espera)
    this.observador?.disconnect()
  }

  irPara(passo: Passo, evento: Event): void {
    evento.preventDefault()
    this.ativo = passo.id
    document.getElementById(passo.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  private observar(): void {
    this.observador?.disconnect()

    if (typeof IntersectionObserver === 'undefined') {
      return
    }

    this.observador = new IntersectionObserver(entradas => {
      const visivel = entradas
        .filter(entrada => entrada.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]

      if (visivel && visivel.target.id !== this.ativo) {
        this.ativo = visivel.target.id
        this.cdr.detectChanges()
        this.mostrarAtivo()
      }
    }, { rootMargin: '-130px 0px -60% 0px' })

    for (const passo of this.passos) {
      const elemento = document.getElementById(passo.id)
      if (elemento) this.observador.observe(elemento)
    }
  }

  // A faixa rola para o lado: mantém o passo ativo à vista
  private mostrarAtivo(): void {
    const faixa = document.querySelector<HTMLElement>('.passos__lista')
    const link = faixa?.querySelector<HTMLElement>('.passos__link--ativo')

    if (faixa && link && faixa.scrollWidth > faixa.clientWidth) {
      faixa.scrollTo({ left: link.offsetLeft - faixa.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' })
    }
  }
}
