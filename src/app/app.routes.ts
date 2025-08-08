import { Routes } from '@angular/router';
import { Login } from './page/login/login';
import { Layout } from './page/layout/layout';
import { Dashboard } from './page/dashboard/dashboard';
import { Register } from './page/register/register';

export const routes: Routes = [
    {
        path: '',
        redirectTo:'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component:Login
    },
    {
        path: 'register',
        component:Register
    },
    {
        path: 'app',
        component: Layout,
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            }
        ]
    }
];
