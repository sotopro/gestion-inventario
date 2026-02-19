import { computed, Injectable, signal } from '@angular/core';

// Interfaz para tipar nuestros productos

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Injectable({
  providedIn: 'root', // singleton: una sola instancia para toda la app
})
export class InventoryService {
  constructor() {
    console.log(
      '⚾️ InventoryService creado (solo se imprime UNA vez si es Singleton',
    );
  }

  // Signal PRIVADO: Estado reactivo protegido
  private readonly _products = signal<Product[]>([
    { id: 1, name: 'Producto 1', price: 100, stock: 10 },
    { id: 2, name: 'Producto 2', price: 200, stock: 20 },
    { id: 3, name: 'Producto 3', price: 300, stock: 30 },
    { id: 4, name: 'Producto 4', price: 400, stock: 40 },
    { id: 5, name: 'Producto 5', price: 500, stock: 50 },
  ]);

  // Signal de solo lectura: los componentes leen pero no modifican directamente este arreglo.
  readonly products = this._products.asReadonly();

  // Computed: Valores derivados que se recalculan automaticamente
  readonly totalProducts = computed(() => this._products().length);
  readonly stockTotal = computed(() =>
    this._products().reduce((acc, product) => acc + product.stock, 0),
  );

  // Escribir: Agregar un nuevo producto al arreglo
  addProduct(product: Omit<Product, 'id'>): void {
    this._products.update((products) => [
      ...products,
      {
        id: products.length + 1,
        name: product.name,
        price: product.price,
        stock: product.stock,
      },
    ]);
    console.log('Producto agregado:', { product });
  }

  // Eliminar un producto por su ID
  removeProduct(id: number): void {
    this._products.update((products) =>
      products.filter((product) => product.id !== id),
    );
    console.log(`Producto con ID ${id} eliminado`);
  }
}
