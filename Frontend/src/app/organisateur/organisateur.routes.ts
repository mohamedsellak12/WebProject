import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { UpdateInfosComponent } from "../pages/update-infos/update-infos.component";
import { UpdatePasswordComponent } from "../pages/update-password/update-password.component";
import { AddEvenementComponent } from "./add-evenement/add-evenement.component";
import { EditEvenementComponent } from "./edit-evenement/edit-evenement.component";
import { ListEvenementComponent } from "./list-evenement/list-evenement.component";
import { OneEvenementComponent } from "./one-evenement/one-evenement.component";
import { TableauDeBordComponent } from "../pages/tableau-de-bord/tableau-de-bord.component";
import { StatsBilletsComponentComponent } from "./stats-billets-component/stats-billets-component.component";

export const organisateurRoutes:Routes=[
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
        path:'evenement',
        component:AddEvenementComponent
    },{
         path:'evenement/:id',
        component:EditEvenementComponent
    },{
        path:'evenements',
        component:ListEvenementComponent
    },{
        path:'single-evenement/:id',
        component:OneEvenementComponent
    },
    {
        path:'test',
        component:StatsBilletsComponentComponent
    }
        ]
    },
    
]
