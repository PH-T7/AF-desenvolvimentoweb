import { Routes } from '@angular/router';
import { CadastroTransacaoComponent } from './components/cadastro-transacao/cadastro-transacao';
import { ListaTransacoesComponent } from './components/lista-transacoes/lista-transacoes';

export const routes: Routes = [
  { path: 'cadastro', component: CadastroTransacaoComponent },
  { path: 'lista', component: ListaTransacoesComponent },
  { path: '', redirectTo: 'cadastro', pathMatch: 'full' },
];
