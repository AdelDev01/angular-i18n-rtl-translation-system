import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { TranslatePipe,TranslateService } from '@ngx-translate/core';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  selectedOption: 'single' | 'macro' | null = null;

  constructor(private router: Router) {}
  
  goToSelected() {
    if (this.selectedOption === 'single') {
      this.router.navigate(['/singlep']);
    } else if (this.selectedOption === 'macro') {
      this.router.navigate(['/singlep']);
    }
  }

}
