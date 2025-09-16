import {  Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { UpdateInfosComponent } from "../pages/update-infos/update-infos.component";
import { UpdatePasswordComponent } from "../pages/update-password/update-password.component";
import { ManageCategoriesComponent } from "./manage-categories/manage-categories.component";
import { ListEvenemetsNoValideComponent } from "./list-evenemets-no-valide/list-evenemets-no-valide.component";
import { TableauDeBordComponent } from "../pages/tableau-de-bord/tableau-de-bord.component";

 export  const adminRoutes:Routes=[
    {
        path:'',
        component:DashboardComponent,
        children:[
            {
                path:'',
                component:TableauDeBordComponent
            },
            {
                path:'profile',
                component:UpdateInfosComponent
            },
            {
                path:'password',
                component:UpdatePasswordComponent
            },
            {
                path:'categories',
                component:ManageCategoriesComponent
            },
            {
                path:'Evenement-no-valider',
                component:ListEvenemetsNoValideComponent
            }
        ]
    },
 ];