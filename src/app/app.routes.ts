import { Routes } from '@angular/router';
import { WetherComponent } from './wether/wether.component';

export const routes: Routes = [
    
    {path:'weather',component:WetherComponent,pathMatch:'full'},
     { path: '', redirectTo: 'weather', pathMatch: 'full' }
];
