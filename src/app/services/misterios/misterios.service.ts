import { Injectable, signal } from '@angular/core'

export interface GrupoMisterios {
  id: number
  nome: string
  dias: string
  // Dias da semana em que se reza (0 = domingo ... 6 = sábado)
  diasSemana: number[]
  resumo: string
}

/**
 * Os quatro grupos de mistérios do Terço Mariano e o controle da janela de escolha.
 */
@Injectable({
  providedIn: 'root'
})
export class MisteriosService {
  readonly grupos: GrupoMisterios[] = [
    { id: 1, nome: 'Mistérios Gozosos', dias: 'Segunda e Sábado', diasSemana: [1, 6], resumo: 'A infância de Jesus' },
    { id: 2, nome: 'Mistérios Dolorosos', dias: 'Terça e Sexta', diasSemana: [2, 5], resumo: 'A Paixão do Senhor' },
    { id: 3, nome: 'Mistérios Gloriosos', dias: 'Quarta e Domingo', diasSemana: [3, 0], resumo: 'A Ressurreição e a glória' },
    { id: 4, nome: 'Mistérios Luminosos', dias: 'Quinta', diasSemana: [4], resumo: 'A vida pública de Jesus' }
  ]

  // Janela de escolha dos mistérios aberta?
  readonly seletorAberto = signal(false)

  // Grupo de mistérios do dia de hoje
  deHoje(): GrupoMisterios {
    const hoje = new Date().getDay()
    return this.grupos.find(grupo => grupo.diasSemana.includes(hoje)) || this.grupos[0]
  }

  abrirSeletor(): void {
    this.seletorAberto.set(true)
  }

  fecharSeletor(): void {
    this.seletorAberto.set(false)
  }
}
