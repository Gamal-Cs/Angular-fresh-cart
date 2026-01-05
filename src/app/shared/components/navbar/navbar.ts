import { CartService } from './../../../features/cart/services/cart-service';
import { isPlatformBrowser } from '@angular/common';
import { Component, computed, DOCUMENT, inject, Input, PLATFORM_ID, Signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../../core/auth/services/auth';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslationService } from '../../../core/services/translation';

@Component({
  selector: 'app-navbar',
  imports: [RouterLinkActive, RouterLink, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly document = inject(DOCUMENT);
  isDropdownOpen = false;
  lang: string = 'en';
  private readonly translationService = inject(TranslationService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cartService = inject(CartService);
  private readonly auth = inject(Auth);
  navCounter = computed(() => this.cartService.cartCounter());
  @Input() layout!: string;
  logout = () => {
    this.auth.logout();
  };

  ngOnInit() {
    const storedLang = localStorage.getItem('lng');
    if (isPlatformBrowser(this.platformId)) {
      this.cartService.getLoggedUserCart().subscribe({
        next: (res) => {
          console.log(res);
          this.cartService.cartCounter.set(res.numOfCartItems);
        },
      });
    }
    if (storedLang) {
      this.lang = storedLang;
    }
    console.log(this.lang);
    // this.navCounter = this.cartService.cartCounter();
    this.auth.decodeToken();
    // this.cartService.cartCounter.subscribe({
    //   next: (value) => {
    //     this.navCounter = value;
    //     console.log(value);
    //   },
    // });
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectedLang(lang: string) {
    this.translationService.changeLang(lang);
    this.lang = lang;
    console.log(`language changed to ${this.lang}`);
    this.isDropdownOpen = false;
  }
}
