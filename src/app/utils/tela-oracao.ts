import { Idioma } from '../models/terco'

/**
 * O que toda tela de oração tem em comum: carregando/erro, idioma e tamanho do texto.
 */
export abstract class TelaOracao {
  carregando = true
  falhou = false

  idioma: Idioma = 'pt'

  passoFonte = 1
  readonly tamanhos = ['1rem', '1.1rem', '1.24rem', '1.4rem']

  get tamanhoTexto(): string {
    return this.tamanhos[this.passoFonte]
  }

  definirIdioma(idioma: Idioma): void {
    this.idioma = idioma
  }

  mudarFonte(passo: number): void {
    this.passoFonte = Math.min(this.tamanhos.length - 1, Math.max(0, this.passoFonte + passo))
  }

  // "1" -> "1º mistério"
  ordinal(numero: number): string {
    return `${numero}º mistério`
  }
}
