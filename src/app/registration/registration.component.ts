import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../services/language.service';
import { LucideAngularModule, Globe, Mail, User, Lock } from 'lucide-angular';


@Component({
  selector: 'app-registration',
  standalone: true,
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css'],
  imports: [TranslatePipe, LucideAngularModule]
})
export class RegistrationComponent implements OnInit {
  readonly Mail = Mail
  readonly User = User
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

