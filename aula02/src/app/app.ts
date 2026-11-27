import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TagList } from './component/tag-list/tag-list';
import { Array } from './component/array/array'

@Component({
  imports: [RouterOutlet, TagList, Array],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula02');
}
