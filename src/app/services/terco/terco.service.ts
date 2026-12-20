import { Injectable } from '@angular/core'
import { RequisicaoService } from '../requisicao/requisicao.service'
import { DadosRosario, Idioma, Oracao } from '../../models/terco'

/**
 * Busca os mistérios e as orações na API.
 * As respostas ficam guardadas enquanto o site estiver aberto, para não buscar de novo a cada tela.
 */
@Injectable({
  providedIn: 'root'
})
export class TercoService {
  private rosario?: Promise<DadosRosario>
  private oracoes = new Map<string, Promise<Oracao[]>>()

  constructor(private requisicao: RequisicaoService) { }

  // Os 20 mistérios do Rosário e as orações do Terço Mariano
  carregarRosario(): Promise<DadosRosario> {
    if (!this.rosario) {
      this.rosario = this.requisicao.get('rosario/misterios')
        .then(resposta => ({
          misterios: resposta?.dados?.misterios || [],
          oracoes: resposta?.dados?.oracoes || []
        }))
        .catch(erro => {
          this.rosario = undefined
          throw erro
        })
    }

    return this.rosario
  }

  // Orações de um terço específico: 'terco-misericordia' ou 'terco-amor'
  carregarOracoes(terco: string): Promise<Oracao[]> {
    let pedido = this.oracoes.get(terco)

    if (!pedido) {
      pedido = this.requisicao.get(`oracoes/${terco}`)
        .then(resposta => resposta?.dados?.oracoes || [])
        .catch(erro => {
          this.oracoes.delete(terco)
          throw erro
        })
      this.oracoes.set(terco, pedido)
    }

    return pedido
  }

  // Texto de uma oração pelo nome, no idioma pedido (cai para o português se não houver latim)
  texto(oracoes: Oracao[], nome: string, idioma: Idioma = 'pt'): string {
    const oracao = oracoes.find(item => item.nome === nome)
    if (!oracao) return ''

    return (idioma === 'lat' && oracao.oracao_latim) ? oracao.oracao_latim : (oracao.oracao || '')
  }
}
