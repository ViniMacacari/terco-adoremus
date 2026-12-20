import { Component, Input } from '@angular/core'

/**
 * Fileira de contas para acompanhar orações repetidas (as 10 Ave-Marias de uma dezena, por exemplo).
 * Tocar no botão avança uma conta; tocar numa conta marca até ela.
 */
@Component({
  selector: 'app-contas',
  standalone: true,
  imports: [],
  templateUrl: './contas.component.html',
  styleUrl: './contas.component.scss'
})
export class ContasComponent {
  // Quantas vezes a oração é rezada
  @Input() total: number = 10

  // Nome da oração, para o botão e para os leitores de tela
  @Input() oracao: string = 'Ave-Maria'

  rezadas = 0

  get contas(): number[] {
    return Array.from({ length: this.total }, (_, i) => i + 1)
  }

  get completo(): boolean {
    return this.rezadas >= this.total
  }

  avancar(): void {
    if (!this.completo) {
      this.rezadas++
    }
  }

  // Tocar numa conta marca até ela; tocar na última marcada desfaz essa
  marcarAte(conta: number): void {
    this.rezadas = this.rezadas === conta ? conta - 1 : conta
  }

  reiniciar(): void {
    this.rezadas = 0
  }
}
