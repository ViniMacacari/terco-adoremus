import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { RevealDirective } from '../../directives/reveal.directive'

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './sobre.component.html',
  styleUrl: './sobre.component.scss'
})
export class SobreComponent {

}
