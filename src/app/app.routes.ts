import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list-component/user-list-component';

export const routes: Routes = [
    {
        path: 'users',
        component: UserListComponent,
    },
    {
        path: '**',
        redirectTo: 'users',
    }
];
