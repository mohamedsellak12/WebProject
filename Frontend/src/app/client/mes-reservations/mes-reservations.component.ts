import { Component, OnInit } from '@angular/core';
import { CommandeService } from '../../services/commande.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-mes-reservations',
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './mes-reservations.component.html',
  styleUrl: './mes-reservations.component.css'
})
export class MesReservationsComponent implements OnInit {
mesreservations:any[]=[]
loading:boolean=true

constructor(private commandeService:CommandeService){

}
ngOnInit(): void {
    this.getClientResevation()
}

getClientResevation(){
  this.commandeService.getReservationsByClient().subscribe({
    next:(res)=>{
      this.mesreservations=res
      this.loading=false
    },
    error:(err)=>{
      console.log(err)
    this.loading=false
    }
  })
}
}
