import {  Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { UpdateInfosComponent } from "../pages/update-infos/update-infos.component";
import { UpdatePasswordComponent } from "../pages/update-password/update-password.component";
import { TableauDeBordComponent } from "../pages/tableau-de-bord/tableau-de-bord.component";
import { MesReservationsComponent } from "./mes-reservations/mes-reservations.component";
import { ReservationComponent } from "./reservation/reservation.component";
import { FavorisComponent } from "./favoris/favoris.component";



export const clientRoutes:Routes=[
    {
        path:'',
        component:DashboardComponent,
        children:[
             {
                path:'',
                component:TableauDeBordComponent
            },{
                path:'mesreservation',
                component:MesReservationsComponent
            },{
                path:'reservation/:id',
                component:ReservationComponent
            },{
                path:'favoris',
                component:FavorisComponent,

            },
             {
        path:'profile',
        component:UpdateInfosComponent
                 },
             {
        path:'password',
        component:UpdatePasswordComponent
                 }
        ]
    },
   

]