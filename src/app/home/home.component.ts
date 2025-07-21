import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { TranslatePipe,TranslateService } from '@ngx-translate/core';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, TranslateModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  selectedOption: 'single' | 'macro' | null = null;

  title = 'world-youth-day';

  currentLanguage = "it";
  isRtl = false;
  
  constructor(private translate: TranslateService, private languageService: LanguageService, private router: Router)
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

  
  goToSelected() {
    if (this.selectedOption === 'single') {
      this.router.navigate(['/singlep']);
    } else if (this.selectedOption === 'macro') {
      this.router.navigate(['/multip']);
    }
  }

  

}
