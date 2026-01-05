import { Component, HostListener } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { ProductList } from '../../../features/product/components/product-list/product-list';

@Component({
  selector: 'app-main-layout',
  imports: [Navbar, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  goToTop() {
    window.scrollTo(0, 0);
  }
  showBtn = false;
  @HostListener('window:scroll') scrollToTop() {
    let scrollTop = document.documentElement.scrollTop;
    if (scrollTop > 500) {
      this.showBtn = true;
    } else {
      this.showBtn = false;
    }
  }
}
