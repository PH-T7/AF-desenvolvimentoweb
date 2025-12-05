import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Importante para o ngModel
import { Router, RouterLink } from '@angular/router'; // Para navegar
import { TransacaoService, Transacao } from '../../services/transacao';

@Component({
  selector: 'app-cadastro-transacao',
  standalone: true,
  imports: [FormsModule, RouterLink], // Importando as ferramentas
  templateUrl: './cadastro-transacao.html',
  styleUrl: './cadastro-transacao.css',
})
export class CadastroTransacaoComponent {
  // 1. Injeção de Dependências
  private service = inject(TransacaoService); // O Telefone
  private router = inject(Router); // O GPS (para mudar de tela sozinho)

  // 2. Variáveis do Formulário (O Bloco de Notas)
  descricao: string = '';
  valor: number = 0;
  tipo: string = 'despesa'; // Valor padrão
  categoria: string = '';

  // 3. Método Salvar (A Ação)
  salvar() {
    // Monta o objeto
    const novaTransacao: Transacao = {
      descricao: this.descricao,
      valor: this.valor,
      tipo: this.tipo,
      categoria: this.categoria,
    };

    // Chama o Service (O Telefone)
    // .subscribe() significa: "Fique na linha esperando a resposta"
    this.service.criar(novaTransacao).subscribe({
      next: () => {
        alert('Transação salva com sucesso!');
        this.router.navigate(['/lista']); // Vai para a lista automaticamente
      },
      error: (erro) => {
        console.error(erro);
        alert('Erro ao salvar!');
      },
    });
  }
}
