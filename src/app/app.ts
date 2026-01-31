import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lateral } from "./lateral/lateral";
import { Rodape } from "./rodape/rodape";
import { Day } from "./day/day";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Lateral, Rodape, Day],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Taskdone');
}
