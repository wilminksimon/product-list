import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  path = "";
  btn_text = "Neues Produkt";

  ngOnInit(){
    this.path = "";

    if (this.path == "detail") {
      this.btn_text = "zurück zur Liste";
    }
  }
}
