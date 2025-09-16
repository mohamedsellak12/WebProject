import { Component, OnInit } from '@angular/core';
import { CommandeService } from '../../services/commande.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-reservation',
  imports: [CommonModule, LoadingComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent implements OnInit {
  reservation:any
  loading:boolean=true

  constructor(private commandeService:CommandeService 
    , private route:ActivatedRoute
  , private router:Router){

  }
  ngOnInit(): void {
    const id=this.route.snapshot.paramMap.get('id');
      this.getResevationById(id)
  }

  getResevationById(id:any){
    this.commandeService.getResevationById(id).subscribe({
      next:(res)=>{
        this.reservation=res
        this.loading=false
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
   getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}
annulerReservation(id:any){
  this.commandeService.annulerReservation(id).subscribe({
    next:(res)=>{
      console.log(res)
      this.router.navigate(['/client/mesreservation'])
    },
    error:(err)=>{
      console.log(err)
    }
  })
}

}
