import { Component, OnInit } from '@angular/core'
import { RouterLink } from '@angular/router'
import { TercoService } from '../../services/terco/terco.service'
import { Oracao } from '../../models/terco'
import { TelaOracao } from '../../utils/tela-oracao'
import { OracaoComponent } from '../../components/oracao/oracao.component'
import { ContasComponent } from '../../components/contas/contas.component'
import { Passo, PassosComponent } from '../../components/passos/passos.component'
import { SINAL_DA_CRUZ } from '../../data/oracoes-fixas'

@Component({
  selector: 'app-terco-misericordia',
  standalone: true,
  imports: [RouterLink, OracaoComponent, ContasComponent, PassosComponent],
  templateUrl: './terco-misericordia.component.html',
  styleUrl: './terco-misericordia.component.scss'
})
export class TercoMisericordiaComponent extends TelaOracao implements OnInit {
  readonly sinalDaCruz = SINAL_DA_CRUZ.pt

  // As cinco dezenas
  readonly dezenas = [1, 2, 3, 4, 5]

  readonly passos: Passo[] = [
    { id: 'inicio', rotulo: 'Início' },
    ...this.dezenas.map(numero => ({ id: 'misterio-' + numero, rotulo: numero + 'º' })),
    { id: 'fim', rotulo: 'Fim' }
  ]

  private oracoes: Oracao[] = []

  constructor(private terco: TercoService) {
    super()
  }

  async ngOnInit(): Promise<void> {
    try {
      this.oracoes = await this.terco.carregarOracoes('terco-misericordia')
      this.falhou = this.oracoes.length === 0
    } catch (erro) {
      console.error(erro)
      this.falhou = true
    }

    this.carregando = false
  }

  oracao(nome: string): string {
    return this.terco.texto(this.oracoes, nome)
  }
}
