import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { roleGuard } from './guards/role.guard';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { ResetPasswordComponent } from './pages/reset-password/reset-password.component';
import { LoginAndRegisterGardService } from './services/login-and-register-gard.service';
import { ListEvenemetsNoValideComponent } from './admin/list-evenemets-no-valide/list-evenemets-no-valide.component';
import { HomeComponent } from './pages/home/home.component';
import { EvenementsRecentSliderComponent } from './pages/evenements-recent-slider/evenements-recent-slider.component';
import { RserverEvenementComponent } from './pages/rserver-evenement/rserver-evenement.component';

export const routes: Routes = [
    {
        path:'',
        component:HomeComponent
    },
    {
        path:'reserver/:id',
        component:RserverEvenementComponent,
        data:{roles:['client']},
        canActivate:[roleGuard]
    }
    ,
    {
        path:'recents',
        component:EvenementsRecentSliderComponent
    },
    {
        path:'login',
        component:LoginComponent,
        canActivate:[LoginAndRegisterGardService]
    },
    {
        path:'register',
        component:RegisterComponent,
        canActivate:[LoginAndRegisterGardService]
    },
    {
        path:'forget-password',
        component:ForgetPasswordComponent,
        canActivate:[LoginAndRegisterGardService]
    },
    {
        path:'reset-password/:token',
        component:ResetPasswordComponent,
        canActivate:[LoginAndRegisterGardService]
    },
    {
        path:'admin',
        loadChildren:()=>import("./admin/admin.routes").then(m=>m.adminRoutes),
        data:{roles:['admin']},
        canActivate:[roleGuard]
    },
    {
        path:'client',
        loadChildren:()=>import("./client/client.routes").then(m=>m.clientRoutes),
        data:{roles:['client']},
        canActivate:[roleGuard]

    },
    {
        path:'organisateur',
        loadChildren:()=>import("./organisateur/organisateur.routes").then(m=>m.organisateurRoutes),
        data:{roles:['organisateur']},
        canActivate:[roleGuard]
    }
];
