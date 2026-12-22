import { Component,Output } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  @Output() tit = new EventEmitter();
  @Output() bod = new EventEmitter();
}
