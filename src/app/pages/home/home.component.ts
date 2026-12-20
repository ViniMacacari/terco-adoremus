import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { RouterLink } from '@angular/router'
import { GrupoMisterios, MisteriosService } from '../../services/misterios/misterios.service'
import { RosarioArteComponent } from '../../components/rosario-arte/rosario-arte.component'
import { RevealDirective } from '../../directives/reveal.directive'

interface Devocao {
  numeral: string
  titulo: string
  descricao: string
  rota?: string
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, RosarioArteComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly grupos: GrupoMisterios[]
  readonly hoje: GrupoMisterios

  // Sem rota: abre a janela de escolha dos mistérios
  readonly devocoes: Devocao[] = [
    { numeral: 'I', titulo: 'Terço Mariano', descricao: 'Cinco mistérios da vida de Cristo, com Nossa Senhora.' },
    { numeral: 'II', titulo: 'Terço da Misericórdia', descricao: 'A confiança na Divina Misericórdia.', rota: '/terco-da-misericordia' },
    { numeral: 'III', titulo: 'Terço do Amor', descricao: 'Jaculatórias de amor a Jesus e a Maria.', rota: '/terco-do-amor' },
    { numeral: 'IV', titulo: 'Rosário', descricao: 'Os vinte mistérios, do início ao fim.', rota: '/rosario' }
  ]

  constructor(private misterios: MisteriosService) {
    this.grupos = misterios.grupos
    this.hoje = misterios.deHoje()
  }

  escolherMisterios(): void {
    this.misterios.abrirSeletor()
  }
}
