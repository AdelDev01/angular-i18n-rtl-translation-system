import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe,TranslateService } from '@ngx-translate/core';
import { LanguageService } from './services/language.service';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Globe, Mail, ArrowLeft } from 'lucide-angular';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterModule, LucideAngularModule, TranslatePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'world-youth-day';
  readonly Globe = Globe;
  readonly Mail = Mail;
  readonly ArrowLeft = ArrowLeft;

  currentLanguage = "it";
  isRtl = false;
  
  constructor(private translate: TranslateService, private languageService: LanguageService)
  {
    this.translate.addLangs(['it', 'en', 'es', 'ar','jp','kr','fr','pt','de']);
    this.translate.setDefaultLang('it');
  }
  
 ngOnInit() {
    this.languageService.getLanguageStream().subscribe(lang => {
      this.currentLanguage = lang;
      this.translate.use(lang);
      this.isRtl = this.languageService.isRtl(lang);
    });

    this.languageService.useLanguage(this.currentLanguage);
  }

  changeLanguage(event: Event) {
    const selectedLang = (event.target as HTMLSelectElement).value;
    this.languageService.useLanguage(selectedLang);
  }
}
