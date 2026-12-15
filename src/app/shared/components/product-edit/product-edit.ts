import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Products } from '../../services/products';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../interfaces/product';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-product-edit',
  styleUrl: './product-edit.scss',
  templateUrl: './product-edit.html',
})

export class ProductEdit {
  route = inject(ActivatedRoute);
  productService = inject(Products);


  ngOnInit() {
    const name = this.route.snapshot.paramMap.get('name');

    if (name) {
      this.productService.setProductDetailByName(name);

      const product = this.productService.productlist()
        .find(item => item.name === name);

      if (product) {
        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          stock: product.stock,
          price: product.price
        });
      }
    }
  }



  router = inject(Router);

  productForm = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required, Validators.minLength(3)]
    }),
    description: new FormControl(''),
    stock: new FormControl(0, {
      validators: [Validators.required, Validators.min(0)]
    }),
    price: new FormControl(0, {
      validators: [Validators.required, Validators.min(0)]
    })
  });


onSubmit() {
    if (this.productForm.valid) {
        const name = this.route.snapshot.paramMap.get('name');

        const oldProduct = this.productService.productlist()
            .find(item => item.name === name);

        if (oldProduct) {
            const updatedProduct: Product = {
                name: this.productForm.value.name || '',
                description: this.productForm.value.description || '',
                specs: oldProduct.specs,
                stock: this.productForm.value.stock ?? 0,
                price: this.productForm.value.price ?? 0
            };

            this.productService.updateProduct(name!, updatedProduct);
            this.router.navigate(['/']);
        }
    }
}


}
