import { Component } from '@angular/core'
import { LottieComponent } from 'ngx-lottie'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [LottieComponent, RouterLink],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {
  options = {
    path: 'assets/animations/maria.json'
  }
}
