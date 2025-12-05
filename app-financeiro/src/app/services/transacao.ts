import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 1. A Interface (O Molde dos dados)
export interface Transacao {
  _id?: string;
  descricao: string;
  valor: number;
  tipo: string;
  categoria: string;
  data?: string;
}

@Injectable({
  providedIn: 'root', // O Singleton
})
export class TransacaoService {
  // 2. Injetar o HttpClient (O "Telefone" do Angular)

  private http = inject(HttpClient);

  // 3. O Endereço da sua API
  private url = 'http://localhost:3000/transacoes';

  constructor() {}

  // --- MÉTODOS DE LIGAÇÃO ---

  // Ligar para a API e pedir a lista (GET)
  listar(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(this.url);
  }

  // Enviar uma nova transação para a API salvar (POST)
  criar(transacao: Transacao): Observable<Transacao> {
    return this.http.post<Transacao>(this.url, transacao);
  }

  // Pedir para a API deletar uma transação pelo ID (DELETE)
  excluir(id: string): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
