import { Component, Input, OnChanges } from '@angular/core'

/**
 * Bloco de uma oração: título, quantas vezes se reza e o texto, verso a verso.
 * Pode vir recolhido (orações muito conhecidas, que se repetem em toda dezena).
 */
@Component({
  selector: 'app-oracao',
  standalone: true,
  imports: [],
  templateUrl: './oracao.component.html',
  styleUrl: './oracao.component.scss'
})
export class OracaoComponent implements OnChanges {
  @Input() titulo: string = ''
  @Input() texto: string = ''

  // Quantas vezes se reza (aparece como "3×"); 0 esconde
  @Input() vezes: number = 0

  // Marca a oração como opcional
  @Input() opcional: boolean = false

  // Começa recolhida, mostrando só o título
  @Input() recolhida: boolean = false

  versos: string[] = []
  aberta = true

  private iniciada = false

  ngOnChanges(): void {
    // Cada linha do texto vira um verso; linha em branco separa estrofes
    this.versos = (this.texto || '').trim().split(/\r?\n/).map(linha => linha.trim())

    if (!this.iniciada) {
      this.aberta = !this.recolhida
      this.iniciada = true
    }
  }

  alternar(): void {
    this.aberta = !this.aberta
  }
}
