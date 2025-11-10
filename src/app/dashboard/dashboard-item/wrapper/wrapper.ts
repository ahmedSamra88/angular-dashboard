import { Component, input } from '@angular/core';

@Component({
  selector: 'app-wrapper',
  imports: [],
  templateUrl: './wrapper.html',
  styleUrl: './wrapper.css',
})
export class Wrapper {
  title = input.required<string>();
  image = input.required<{path:string;alt:string}>();
}
