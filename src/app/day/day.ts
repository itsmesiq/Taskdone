import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tarefa } from '../tarefa';
import { TarefaService } from '../tarefa.service';

@Component({
  selector: 'app-day',
  imports: [FormsModule, CommonModule],
  templateUrl: './day.html',
  styleUrl: './day.css',
})
export class Day implements OnInit {
  tarefaServ: TarefaService;
  tarefa: Tarefa = new Tarefa();
  acesso: string = "";

  constructor(tarefaServ: TarefaService) {
    this.tarefaServ = tarefaServ;
  }

  adicionarTarefa(): void {
    this.tarefaServ.adicionar(this.tarefa);
    this.tarefa = new Tarefa();
  }

  excluir(titulo: string): void{
    this.tarefaServ.remover(titulo);
  }

  addZero = (x: number) => (x > 9) ? `${x}`:`0${x}`;

  formataData(d: Date): string {
    var dataStr = "";
    dataStr += this.addZero(d.getDate()) +"/"+ this.addZero(d.getMonth()+1) +"/"+ d.getFullYear();
    return dataStr;
  }

  ngOnInit(): void {
    let d: Date = new Date();
    this.acesso = this.formataData(d);
  }
}
