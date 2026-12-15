import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Products } from '../../services/products';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-product-detail',
  styleUrl: './product-detail.scss',
  templateUrl: './product-detail.html',
})
export class ProductDetail {

  private route = inject(ActivatedRoute);
  productService = inject(Products);


  detail = this.productService.productdetail

  ngOnInit() {
    let currentName = this.route.snapshot.paramMap.get('name');
    if (currentName) this.productService.setProductDetailByName(currentName)
  }

  deleteDetail() {
    // this.detail.name = "";
  }
}
