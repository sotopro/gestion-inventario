import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Server } from '../../interfaces/server.interface';

@Component({
  selector: 'app-server-card',
  imports: [NgClass],
  templateUrl: './server-card.component.html',
  styleUrl: './server-card.component.css',
})
export class ServerCardComponent {
  // Signal Input obligatorio - el padre DEBE pasar este dato

  server = input.required<Server>();

  onChangeServerStatus = output<boolean>();

  onServerStatusChange(status: boolean) {
    this.onChangeServerStatus.emit(status);
  }
}
