import { Injectable } from '@angular/core';
import { Tarefa } from './tarefa';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private tarefas: Array<Tarefa>;

  constructor() { this.tarefas = new Array<Tarefa>(); }

  private getPos(titulo: string): number{
    for (let i = 0; i < this.tarefas.length; i++){
      if(titulo==this.tarefas[i].titulo){
        return i;
      } 
    }
    return -1;
  }

  adicionar(tarefa: Tarefa): void {
    this.tarefas.push(tarefa);
  }

  remover(titulo: string): void{
    let pos = this.getPos(titulo);

    if(pos > -1){
      this.tarefas.splice(pos, 1);
    }
  }

  obterTodas = (): Array<Tarefa> => this.tarefas;

  alternarConclusao(t: Tarefa): void {
    t.concluida = !t.concluida;
  }
}
