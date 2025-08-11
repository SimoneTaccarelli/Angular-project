import { Routes } from '@angular/router';
import { Login } from './page/login/login';
import { Layout } from './page/layout/layout';

import { Register } from './page/register/register';
import { Home } from './page/home/home';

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
                path: 'home',
                component: Home
            }
        ]
    }
];
