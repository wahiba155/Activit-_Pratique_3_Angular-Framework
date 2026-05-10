import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  public products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.productService.getAllProducts().subscribe({
      next: resp => {
        this.products = resp;
      },
      error: err => {
        console.log(err);
      }
    });
  }

  handleDelete(product: any) {
    let v = confirm("Etes-vous sûr ?");
    if (v == true) {
      this.productService.deleteProduct(product).subscribe({
        next: value => {
          this.getProducts(); // ✅ corrigé : getProducts() et non getAllProducts()
        },
        error: err => {       // ✅ corrigé : à l'intérieur du subscribe
          console.log(err);
        }
      });
    }
  }
}