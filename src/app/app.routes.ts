import { Routes } from '@angular/router';
import { DashboardComponent } from './components/Pages/dashboard/dashboard.component';
import { HomeComponent } from './components/Pages/home/home.component';

export const routes: Routes = [


    {path: 'dashboard',component: DashboardComponent,},

    {path: '',component: HomeComponent,},

    {path: '**',redirectTo: '',pathMatch: 'full',},
];
