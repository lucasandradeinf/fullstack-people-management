import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PessoaService } from '../services/pessoa.service';
import { Pessoa } from '../models/pessoa';

@Component({
  selector: 'app-pessoas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pessoas.html',
  styleUrl: './pessoas.css'
})
export class Pessoas implements OnInit {

  pessoas: Pessoa[] = [];
  pessoasOriginais: Pessoa[] = [];

  pessoa: Pessoa = {} as Pessoa;
  termo: string = '';

  constructor(private service: PessoaService) {}

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.service.listar().subscribe({
      next: data => {

        data.forEach(p => {
          if (p.data_nasc)
            p.data_nasc = this.converterDataParaBR(p.data_nasc);
        });

        this.pessoasOriginais = data.sort((a, b) =>
          a.nome.localeCompare(b.nome)
        );

        this.pessoas = [...this.pessoasOriginais];
      },
      error: () => alert('Erro ao carregar pessoas')
    });
  }

  salvar() {

    if (!this.pessoa.nome) {
      alert('Nome é obrigatório.');
      return;
    }

    if (!this.validarCPF(this.pessoa.cpf || '')) {
      alert('CPF inválido.');
      return;
    }

    const payload = {
      ...this.pessoa,
      data_nasc: this.converterDataParaISO(this.pessoa.data_nasc)
    };

    const operacao = this.pessoa.id
      ? this.service.atualizar(payload)
      : this.service.criar(payload);

    operacao.subscribe({
      next: () => this.listar(),
      error: () => alert('Erro ao salvar')
    });

    this.limparFormulario();
  }

  limparFormulario() {
    this.pessoa = {} as Pessoa;
  }

  editar(p: Pessoa) {
    this.pessoa = { ...p };
  }

  excluir(id: number) {
    if (confirm('Deseja excluir esta pessoa?')) {
      this.service.excluir(id)
        .subscribe(() => this.listar());
    }
  }

  pesoIdeal(id: number) {
    this.service.pesoIdeal(id).subscribe(res => {
      alert(`Peso ideal: ${res.peso_ideal.toFixed(2)} kg`);
    });
  }

  pesquisar() {

    const termo = this.termo.trim().toLowerCase();

    if (!termo) {
      this.limparPesquisa();
      return;
    }

    this.pessoas = this.pessoasOriginais.filter(p =>
      p.nome.toLowerCase().includes(termo)
    );
  }

  limparPesquisa() {
    this.termo = '';
    this.pessoas = [...this.pessoasOriginais];
  }

  aplicarMascaraData(event: any) {

    let v = event.target.value.replace(/\D/g, '');

    if (v.length > 8) v = v.slice(0, 8);

    if (v.length >= 5)
      v = v.replace(/(\d{2})(\d{2})(\d+)/, '$1/$2/$3');
    else if (v.length >= 3)
      v = v.replace(/(\d{2})(\d+)/, '$1/$2');

    event.target.value = v;
    this.pessoa.data_nasc = v;
  }

  converterDataParaISO(data: string): string {
    if (!data) return '';
    const [dia, mes, ano] = data.split('/');
    return `${ano}-${mes}-${dia}`;
  }

  converterDataParaBR(data: string): string {
    if (!data) return '';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  aplicarMascaraCPF(event: any) {

    let v = event.target.value.replace(/\D/g, '');

    if (v.length > 11) v = v.slice(0, 11);

    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    event.target.value = v;
    this.pessoa.cpf = v;
  }

  validarCPF(cpf: string): boolean {

    cpf = cpf.replace(/\D/g, '');

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf))
      return false;

    let soma = 0;

    for (let i = 0; i < 9; i++)
      soma += +cpf[i] * (10 - i);

    let resto = soma % 11;
    let dig1 = resto < 2 ? 0 : 11 - resto;

    if (dig1 !== +cpf[9]) return false;

    soma = 0;

    for (let i = 0; i < 10; i++)
      soma += +cpf[i] * (11 - i);

    resto = soma % 11;
    let dig2 = resto < 2 ? 0 : 11 - resto;

    return dig2 === +cpf[10];
  }
}