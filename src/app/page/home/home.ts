import { Component, inject } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { SearchService } from '../../core/services/search.service';
import { ProductsService, Product } from '../../core/services/products.service';
@Component({
  selector: 'app-home',
  imports: [SlicePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

products: Product[] = [];

constructor(
  private searchService: SearchService,
  private productsService: ProductsService
) {
  this.loadProducts();
}

get filteredProducts(){
  const term = this.searchService.searchTerm;
  if (!term || term.trim() === '') {
    return this.products; // Mostra tutti i prodotti se non c'è ricerca
  }
  return this.products.filter(product =>
    product.title.toLowerCase().includes(term.toLowerCase())
  );
}

loadProducts() {
  this.productsService.getAll().subscribe({
    next: (data: Product[]) => {
      this.products = data;
    }, 
    error: (error: any) => {
      console.error('Error loading products:', error);
    }
  });
}

 



}
