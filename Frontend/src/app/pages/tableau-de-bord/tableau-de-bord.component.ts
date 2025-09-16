import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EvenementService } from '../../services/evenement.service';
import { StatsBilletsComponentComponent } from "../../organisateur/stats-billets-component/stats-billets-component.component";
import { StatsUtilisateursComponent } from "../../admin/stats-utilisateurs/stats-utilisateurs.component";
import { CommandeService } from '../../services/commande.service';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-tableau-de-bord',
  imports: [CommonModule, RouterModule, StatsBilletsComponentComponent, StatsUtilisateursComponent, LoadingComponent],
  templateUrl: './tableau-de-bord.component.html',
  styleUrl: './tableau-de-bord.component.css'
})
export class TableauDeBordComponent implements OnInit{
user:any;
numberOfEventsEnAttent:number|null=null
numberOfEventsValid:number|null=null
numberOfEventsDispo:number|null=null
NumberOfAllEvents:number|null=null
NumberOfReservationValidated:number|null=null
eventsRecents:any[]=[]
commandesRecents:any[]=[]
loading:boolean=false
constructor(private authService:AuthService 
  ,private evenementService:EvenementService
   ,private commandeService:CommandeService){

}
  ngOnInit(): void {
    this.getCurrentUser()
    this.getNumberofEnentsEnAttent()
    this.getNumberOfEventsValid()
    this.getNombreEvenementDisponible()
    this.getEvenementsRecents()
    this.getNumberOfAllEvents()
    this.getClientCommandesRecents()
    this.getValidatedCommandsCount()
  }

  getNumberOfAllEvents(){
    this.evenementService.getNumberOfAllEvents().subscribe({
      next:(res)=>{
        this.NumberOfAllEvents=res.count
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getValidatedCommandsCount(){
    this.commandeService.getValidatedCommandsCount().subscribe({
        next:(res)=>{
        this.NumberOfReservationValidated=res.commandes_validees
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getCurrentUser(){
      this.authService.getUser().subscribe({
        next:(res)=>{
          this.user=res
        },
        error:(err)=>{
          console.log(err)
        }
      })
  }

  getNumberofEnentsEnAttent(){
    this.evenementService.nombreEvenementEnAttent().subscribe({
      next:(res)=>{
        this.numberOfEventsEnAttent=res.count
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  getNumberOfEventsValid(){
    this.evenementService.nombreEvenementValid().subscribe({
      next:(res)=>{
        this.numberOfEventsValid=res.count
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getNombreEvenementDisponible(){
    this.evenementService.nombreEvenementDisponible().subscribe({
      next:(res)=>{
        this.numberOfEventsDispo=res.evenements_disponibles
      },error:(err)=>{
        console.log(err)
      }
    })
  }
  getEvenementsRecents(){
    this.evenementService.getEvenementsRecents().subscribe({
      next:(res)=>{
        this.eventsRecents=res
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getClientCommandesRecents(){
    this.loading=true
    this.commandeService.getReservationsRecentByClient().subscribe({
      next:(res)=>{
        this.commandesRecents=res
        this.loading=false
      },
      error:(err)=> {
        this.loading=false
          console.log(err)
      },
    })
  }
}
