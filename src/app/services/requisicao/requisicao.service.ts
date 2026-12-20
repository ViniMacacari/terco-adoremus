import { Injectable } from '@angular/core'
import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { firstValueFrom, throwError } from 'rxjs'
import { catchError } from 'rxjs/operators'
import { environment } from '../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class RequisicaoService {
  private apiUrl: string = environment.apiUrl

  constructor(private http: HttpClient) { }

  get<T = any>(endpoint: string): Promise<T> {
    return firstValueFrom(
      this.http.get<T>(`${this.apiUrl}/${endpoint}`).pipe(catchError(this.handleError))
    )
  }

  private handleError(error: HttpErrorResponse) {
    const mensagem = error.error instanceof ErrorEvent ? error.error.message : error.message
    return throwError(() => ({ erro: `Erro: ${mensagem}` }))
  }
}
