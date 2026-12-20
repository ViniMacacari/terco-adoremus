import { Component, OnInit } from '@angular/core'
import { RouterLink } from '@angular/router'
import { TercoService } from '../../services/terco/terco.service'
import { Misterio, Oracao, TextoBilingue } from '../../models/terco'
import { TelaOracao } from '../../utils/tela-oracao'
import { OracaoComponent } from '../../components/oracao/oracao.component'
import { ContasComponent } from '../../components/contas/contas.component'
import { Passo, PassosComponent } from '../../components/passos/passos.component'
import { OFERECIMENTO_ROSARIO, SINAL_DA_CRUZ } from '../../data/oracoes-fixas'

interface Grupo {
  id: number
  terco: string
  dias: string
  misterios: Misterio[]
}

@Component({
  selector: 'app-rosario',
  standalone: true,
  imports: [RouterLink, OracaoComponent, ContasComponent, PassosComponent],
  templateUrl: './rosario.component.html',
  styleUrl: './rosario.component.scss'
})
export class RosarioComponent extends TelaOracao implements OnInit {
  readonly sinalDaCruz = SINAL_DA_CRUZ
  readonly oferecimento = OFERECIMENTO_ROSARIO

  grupos: Grupo[] = []
  passos: Passo[] = []

  private oracoes: Oracao[] = []

  constructor(private terco: TercoService) {
    super()
  }

  async ngOnInit(): Promise<void> {
    try {
      const dados = await this.terco.carregarRosario()

      this.oracoes = dados.oracoes
      this.grupos = this.agruparPorTerco(dados.misterios)
      this.falhou = this.grupos.length === 0
      this.passos = [
        { id: 'inicio', rotulo: 'Início' },
        ...this.grupos.map(grupo => ({ id: 'grupo-' + grupo.id, rotulo: grupo.terco.replace(/^Mistérios?\s+/i, '') })),
        { id: 'fim', rotulo: 'Fim' }
      ]
    } catch (erro) {
      console.error(erro)
      this.falhou = true
    }

    this.carregando = false
  }

  oracao(nome: string): string {
    return this.terco.texto(this.oracoes, nome, this.idioma)
  }

  t(texto: TextoBilingue): string {
    return texto[this.idioma]
  }

  private agruparPorTerco(misterios: Misterio[]): Grupo[] {
    const grupos: Grupo[] = []

    for (const misterio of misterios) {
      let grupo = grupos.find(item => item.id === misterio.id_terco)

      if (!grupo) {
        grupo = { id: misterio.id_terco, terco: misterio.terco, dias: misterio.dias_terco, misterios: [] }
        grupos.push(grupo)
      }

      grupo.misterios.push(misterio)
    }

    return grupos
  }
}
