import { Component, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-one-evenement',
  imports: [CommonModule,RouterModule],
  templateUrl: './one-evenement.component.html',
  styleUrl: './one-evenement.component.css'
})
export class OneEvenementComponent implements OnInit {
  evenement:any={}
  loading:boolean=false

  constructor(private evenementService:EvenementService ,private  router:Router, private route:ActivatedRoute){
   

  }
  ngOnInit(): void {
    const id= this.route.snapshot.params['id']
    this.getEvenementById(id)
}


getEvenementById(id:string){
  this.loading=true
    this.evenementService.getEvenementByIdOrga(id).subscribe({
      next:(res)=>{
        this.evenement=res
        this.loading=false
      },
      error:(err)=>{
        console.log(err.error)
        this.loading=false
      }
    })
  }
  getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}

// getPrixMin(billets: any[]): string {
//   if (!billets || billets.length === 0) return '---';
//   const prix = billets.map(b => b.prix);
//   return Math.min(...prix).toFixed(2);
// }
onDelete(id:string){
  this.evenementService.deleteEvenement(id).subscribe({
    next:(res)=>{
      this.router.navigate(['/organisateur/evenements'])
    }  ,
    error:(err)=>{
      console.log(err)
    }
  })

}


}
