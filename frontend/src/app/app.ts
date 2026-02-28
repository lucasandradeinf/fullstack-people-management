import { Component } from '@angular/core';
import { Pessoas } from './pessoas/pessoas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Pessoas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}