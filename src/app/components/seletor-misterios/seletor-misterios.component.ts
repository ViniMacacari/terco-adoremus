import { Component, HostListener } from '@angular/core'
import { RouterLink } from '@angular/router'
import { GrupoMisterios, MisteriosService } from '../../services/misterios/misterios.service'

/**
 * Janela para escolher qual grupo de mistérios do Terço Mariano rezar.
 * Abre por MisteriosService.abrirSeletor() e destaca os mistérios do dia.
 */
@Component({
  selector: 'app-seletor-misterios',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './seletor-misterios.component.html',
  styleUrl: './seletor-misterios.component.scss'
})
export class SeletorMisteriosComponent {
  readonly grupos: GrupoMisterios[]
  readonly hoje: GrupoMisterios

  constructor(public misterios: MisteriosService) {
    this.grupos = misterios.grupos
    this.hoje = misterios.deHoje()
  }

  fechar(): void {
    this.misterios.fecharSeletor()
  }

  @HostListener('document:keydown.escape')
  aoApertarEsc(): void {
    this.fechar()
  }
}
