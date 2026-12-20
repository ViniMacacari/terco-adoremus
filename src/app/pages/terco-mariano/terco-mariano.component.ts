import { Component, OnDestroy, OnInit } from '@angular/core'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { Subscription } from 'rxjs'
import { TercoService } from '../../services/terco/terco.service'
import { MisteriosService } from '../../services/misterios/misterios.service'
import { Misterio, Oracao, TextoBilingue } from '../../models/terco'
import { TelaOracao } from '../../utils/tela-oracao'
import { OracaoComponent } from '../../components/oracao/oracao.component'
import { ContasComponent } from '../../components/contas/contas.component'
import { Passo, PassosComponent } from '../../components/passos/passos.component'
import {
  JACULATORIA_SAGRADO_CORACAO, OFERECIMENTO_TERCO, ORACAO_DE_FATIMA, PELO_PAPA_E_PELO_CLERO,
  ROGAI_POR_NOS, SANTOS_INTERCESSORES, SINAL_DA_CRUZ
} from '../../data/oracoes-fixas'

@Component({
  selector: 'app-terco-mariano',
  standalone: true,
  imports: [RouterLink, OracaoComponent, ContasComponent, PassosComponent],
  templateUrl: './terco-mariano.component.html',
  styleUrl: './terco-mariano.component.scss'
})
export class TercoMarianoComponent extends TelaOracao implements OnInit, OnDestroy {
  readonly sinalDaCruz = SINAL_DA_CRUZ
  readonly oferecimento = OFERECIMENTO_TERCO
  readonly oracaoFatima = ORACAO_DE_FATIMA
  readonly peloPapa = PELO_PAPA_E_PELO_CLERO
  readonly sagradoCoracao = JACULATORIA_SAGRADO_CORACAO

  misterios: Misterio[] = []
  misterioDesc = ''
  frequencia = ''
  passos: Passo[] = []

  // Sem dados para o número de mistério da URL
  naoEncontrado = false

  private oracoes: Oracao[] = []
  private santosPorMisterio: Record<number, string[]> = {}
  private inscricao?: Subscription

  constructor(
    private route: ActivatedRoute,
    private terco: TercoService,
    private seletor: MisteriosService
  ) {
    super()
  }

  ngOnInit(): void {
    // Trocar de mistérios pela janela de escolha muda só o parâmetro da rota
    this.inscricao = this.route.paramMap.subscribe(parametros => {
      this.carregar(Number(parametros.get('misterio')))
    })
  }

  ngOnDestroy(): void {
    this.inscricao?.unsubscribe()
  }

  async carregar(idTerco: number): Promise<void> {
    this.carregando = true
    this.falhou = false
    this.naoEncontrado = false

    try {
      const dados = await this.terco.carregarRosario()
      const grupo = dados.misterios.filter(misterio => misterio.id_terco === idTerco)

      this.oracoes = dados.oracoes
      this.misterios = grupo
      this.naoEncontrado = grupo.length === 0
      this.misterioDesc = grupo[0]?.terco || ''
      this.frequencia = grupo[0]?.dias_terco || ''
      this.santosPorMisterio = {}
      this.passos = [
        { id: 'inicio', rotulo: 'Início' },
        ...grupo.map(misterio => ({ id: 'misterio-' + misterio.ordem_misterio, rotulo: misterio.ordem_misterio + 'º' })),
        { id: 'fim', rotulo: 'Fim' }
      ]
    } catch (erro) {
      console.error(erro)
      this.falhou = true
    }

    this.carregando = false
  }

  // Texto de uma oração da API no idioma escolhido
  oracao(nome: string): string {
    return this.terco.texto(this.oracoes, nome, this.idioma)
  }

  // Texto fixo no idioma escolhido
  t(texto: TextoBilingue): string {
    return texto[this.idioma]
  }

  // Dois santos sorteados por mistério (o sorteio vale enquanto a tela estiver aberta)
  intercessao(misterio: Misterio): string {
    const chave = misterio.ordem_misterio

    if (!this.santosPorMisterio[chave]) {
      const disponiveis = [...SANTOS_INTERCESSORES]
      const sorteados: string[] = []

      while (sorteados.length < 2 && disponiveis.length) {
        sorteados.push(disponiveis.splice(Math.floor(Math.random() * disponiveis.length), 1)[0])
      }

      this.santosPorMisterio[chave] = sorteados
    }

    return this.santosPorMisterio[chave].map(santo => `${santo}: ${this.t(ROGAI_POR_NOS)}.`).join('\n')
  }

  escolherMisterios(): void {
    this.seletor.abrirSeletor()
  }
}
