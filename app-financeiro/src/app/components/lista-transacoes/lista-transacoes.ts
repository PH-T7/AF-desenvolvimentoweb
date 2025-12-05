import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para o @for e Pipes
import { RouterLink } from '@angular/router';
import { TransacaoService, Transacao } from '../../services/transacao';

@Component({
  selector: 'app-lista-transacoes',
  standalone: true,
  imports: [CommonModule, RouterLink], // Importando ferramentas visuais
  templateUrl: './lista-transacoes.html',
  styleUrl: './lista-transacoes.css',
})
export class ListaTransacoesComponent implements OnInit {
  // 1. Injeção do Service
  private service = inject(TransacaoService);

  // 2. Variável para guardar a lista que vem do servidor
  listaTransacoes: Transacao[] = [];

  // 3. Método que roda assim que a tela abre (Inicialização)
  ngOnInit() {
    this.carregarLista();
  }

  carregarLista() {
    // Chama o "Telefone" (Service) e pede os dados (GET)
    this.service.listar().subscribe({
      next: (dados) => {
        this.listaTransacoes = dados; // Guarda os dados na variável
        console.log('Dados recebidos:', dados);
      },
      error: (erro) => console.error('Erro ao carregar:', erro),
    });
  }

  remover(id: string) {
    if (confirm('Tem certeza que deseja apagar?')) {
      this.service.excluir(id).subscribe(() => {
        this.carregarLista(); // Recarrega a lista para sumir o item
      });
    }
  }
}
