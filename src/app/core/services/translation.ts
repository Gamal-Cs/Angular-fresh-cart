import { Injectable, Inject, PLATFORM_ID, DOCUMENT } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  constructor(
    private translateService: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(DOCUMENT) private document: Document
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem('lng');
      const defaultLang = this.translateService.getDefaultLang();
      const langToUse = savedLang || defaultLang || 'en';

      this.translateService.use(langToUse);

      if (!savedLang) {
        localStorage.setItem('lng', langToUse);
      }
      this.changeLayout(langToUse);
    }
  }

  changeLang(lang: string) {
    this.translateService.use(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lng', lang);
    }
    this.changeLayout(lang);
  }

  changeLayout(language: string) {
    if (language === 'ar') {
      this.document.documentElement.dir = 'rtl';
      this.document.documentElement.lang = 'ar';
    } else {
      this.document.documentElement.dir = 'ltr';
      this.document.documentElement.lang = 'en';
    }
  }
}
