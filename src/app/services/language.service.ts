import { Injectable } from '@angular/core';
import { TranslateService, LangChangeEvent } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private rtlLanguages = ['ar'];
  private currentLang$ = new BehaviorSubject<string>('it');

  constructor(private translate: TranslateService)
  {
    const savedLang = typeof window !== 'undefined' ? localStorage.getItem('lang') : null;

    this.translate.addLangs(['it', 'en', 'es', 'ar','jp','kr','fr','pt','de']);
    this.translate.setDefaultLang('it');

    this.useLanguage(savedLang || 'it');

    this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      this.currentLang$.next(event.lang);
    });
  }

  useLanguage(lang: string)
  {
    this.translate.use(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('lang', lang);
    }
    this.currentLang$.next(lang);
  } 

  getCurrentLanguage(): string {
    return this.translate.currentLang;
  }

  getLanguageStream() {
    return this.currentLang$.asObservable();
  }

  isRtl(lang?: string): boolean {
    const l = lang || this.translate.currentLang;
    return this.rtlLanguages.includes(l);
  }
}
