import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { MisteriosService } from '../../services/misterios/misterios.service'

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  constructor(private misterios: MisteriosService) { }

  tercoMariano(): void {
    this.misterios.abrirSeletor()
  }
}
