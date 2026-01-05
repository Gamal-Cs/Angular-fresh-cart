import { Component, inject, PLATFORM_ID } from '@angular/core';
import { ProductList } from '../../../product/components/product-list/product-list';
import { MainSlider } from '../main-slider/main-slider';
import { isPlatformBrowser, isPlatformServer } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ProductList, MainSlider],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  id = inject(PLATFORM_ID);

  ngOnInit() {
    console.log(isPlatformBrowser(this.id));
    console.log(isPlatformServer(this.id));
  }
}
