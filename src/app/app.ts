import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { Message } from './component/message/message';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Message],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('logintemplate');
}
