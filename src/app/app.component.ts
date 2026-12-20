import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { MenuComponent } from './components/menu/menu.component'
import { FooterComponent } from './components/footer/footer.component'
import { SeletorMisteriosComponent } from './components/seletor-misterios/seletor-misterios.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenuComponent, FooterComponent, SeletorMisteriosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'santo-terco'
}
