import { Component, signal } from '@angular/core';


import { Main } from './component/main/main';
import { Footer } from './component/footer/footer';
import { Header } from './component/header/header';

@Component({
  imports: [ Header, Main, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula03');
}
