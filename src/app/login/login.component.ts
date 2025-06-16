import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../services/language.service';
import { LucideAngularModule, Globe, Mail, Lock } from 'lucide-angular';


@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [TranslatePipe, LucideAngularModule]
})
export class LoginComponent implements OnInit {
  readonly Mail = Mail
  readonly Lock = Lock

    currentLanguage = 'it';
  isRtl = false;

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.currentLanguage = this.languageService.getCurrentLanguage();
    this.isRtl = this.languageService.isRtl(this.currentLanguage);

    this.languageService.getLanguageStream().subscribe(lang => {
      this.currentLanguage = lang;
      this.isRtl = this.languageService.isRtl(lang);
    });
  }
}

