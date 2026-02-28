import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoaService {

  private api = 'http://127.0.0.1:8000/pessoas/';

  constructor(private http: HttpClient) {}

  listar(): Observable<Pessoa[]> {
    return this.http.get<Pessoa[]>(this.api);
  }

  criar(p: Pessoa): Observable<Pessoa> {
    return this.http.post<Pessoa>(this.api, p);
  }

  atualizar(p: Pessoa): Observable<Pessoa> {
    return this.http.put<Pessoa>(this.api + p.id + '/', p);
  }

  excluir(id: number) {
    return this.http.delete(this.api + id + '/');
  }

  pesoIdeal(id: number) {
    return this.http.get<any>(this.api + id + '/peso-ideal/');
  }
}