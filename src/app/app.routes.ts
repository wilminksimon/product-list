import { Routes } from '@angular/router';
import { ProductDetail } from './shared/components/product-detail/product-detail';
import { ProductList } from './shared/components/product-list/product-list';
import { ErrorPage } from "./shared/components/error-page/error-page";

export const routes: Routes = [
    {path:"", component:ProductList},
    {path:"detail/:name", component:ProductDetail},
    {path:"**", component:ErrorPage}
];
