import { Component } from '@angular/core'

interface Conta {
  x: number
  y: number
  raio: number
  atraso: number
}

/**
 * Desenho de um terço em SVG: cinco dezenas em volta, a medalha, as contas do pendente e a cruz.
 * As contas acendem em sequência, como quem vai rezando.
 */
@Component({
  selector: 'app-rosario-arte',
  standalone: true,
  imports: [],
  templateUrl: './rosario-arte.component.html',
  styleUrl: './rosario-arte.component.scss'
})
export class RosarioArteComponent {
  readonly contas: Conta[] = this.montarContas()

  private montarContas(): Conta[] {
    const contas: Conta[] = []
    const centroX = 150
    const centroY = 140
    const raioX = 112
    const raioY = 118

    // Pendente, de baixo para cima: 1 conta grande, 3 pequenas, 1 grande (a cruz fica abaixo)
    const pendente = [{ y: 352, raio: 6.5 }, { y: 334, raio: 4.5 }, { y: 320, raio: 4.5 }, { y: 306, raio: 4.5 }, { y: 288, raio: 6.5 }]
    for (const conta of pendente) {
      contas.push({ x: centroX, y: conta.y, raio: conta.raio, atraso: 0 })
    }

    // Volta: 5 dezenas separadas por 4 contas grandes; a medalha fecha a volta embaixo
    const total = 54
    const abertura = 26
    for (let i = 0; i < total; i++) {
      const angulo = (90 + abertura / 2 + ((i + 0.5) / total) * (360 - abertura)) * Math.PI / 180
      const grande = i % 11 === 10
      contas.push({
        x: centroX + raioX * Math.cos(angulo),
        y: centroY + raioY * Math.sin(angulo),
        raio: grande ? 6.5 : 4.5,
        atraso: 0
      })
    }

    // Cada conta acende um pouco depois da anterior
    contas.forEach((conta, i) => conta.atraso = Math.round(i * 0.11 * 100) / 100)
    return contas
  }
}
