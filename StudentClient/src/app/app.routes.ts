import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Students } from './components/students/students';
import { Register } from './components/register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'students', component: Students , canActivate: [authGuard]},
    { path: '', redirectTo: 'login', pathMatch: 'full' },
];

