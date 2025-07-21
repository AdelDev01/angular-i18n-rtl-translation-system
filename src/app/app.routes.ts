import { Routes } from '@angular/router';
import { MultipComponent } from './multip/multip.component';
import { AppComponent } from './app.component';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { SinglepComponent } from './singlep/singlep.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'singlep', component: SinglepComponent },
  { path: 'multip', component: MultipComponent }
];

export const appRouter = provideRouter(routes);