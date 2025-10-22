import { Routes } from '@angular/router';

import { Registration } from './component/registration/registration';
import { Notfound } from './component/notfound/notfound';
import { Login } from './component/login/login';
import { Lostpass } from './component/lostpass/lostpass';
import { Passmod } from './component/passmod/passmod';
import { Profile } from './component/profile/profile';
import { Main } from './component/main/main';

export const routes: Routes = [


    {path: 'login', component: Login}
    ,{path:'main', component:Main}
    ,{path: 'registration', component:Registration}
    ,{path: 'profile', component:Profile}
    ,{path: 'lostpass', component:Lostpass}
    ,{path:'passmod', component:Passmod}
    ,{path: '**', component:Notfound}
    ,{path: '', redirectTo: '/login', pathMatch: 'full'}
    
];
