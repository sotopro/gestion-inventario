import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ServerCardComponent } from './components/server-card/server-card.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { Server } from './interfaces/server.interface';
import { InventoryService, type Product } from './services/inventory.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, ServerCardComponent, UserListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // inject() en lugar de contructor injection
  private inventoryService = inject(InventoryService);

  products = this.inventoryService.products;
  totalProducts = this.inventoryService.totalProducts;
  stockTotal = this.inventoryService.stockTotal;

  // Signal para formulario

  name = signal('');
  price = signal(0);
  stock = signal(0);

  servers = signal<Server[]>([
    {
      ip: '192.168.1.1',
      name: 'Server 1',
      online: true,
    },
    {
      ip: '192.168.1.2',
      name: 'Server 2',
      online: false,
    },
    {
      ip: '192.168.1.3',
      name: 'Server 3',
      online: true,
    },
    {
      ip: '192.168.1.4',
      name: 'Server 4',
      online: false,
    },
  ]);

  onUpdateServer(server: Server, status: boolean) {
    this.servers.update((serverList) =>
      serverList.map((s) =>
        s.ip === server.ip ? { ...s, online: status } : s,
      ),
    );
  }

  addProduct(): void {
    const newProduct: Omit<Product, 'id'> = {
      name: this.name(),
      price: this.price(),
      stock: this.stock(),
    };

    if (this.name().trim() === '' || this.stock() <= 0 || this.price() <= 1) {
      alert('Por favor, ingrese un nombre, precio y stock válidos.');
      return;
    }

    this.inventoryService.addProduct(newProduct);
  }

  deleteProduct(id: number): void {
    this.inventoryService.removeProduct(id);
  }
}
