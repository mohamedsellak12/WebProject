import { Component, OnDestroy, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-list-evenemets-no-valide',
  imports: [CommonModule, LoadingComponent],
  templateUrl: './list-evenemets-no-valide.component.html',
  styleUrl: './list-evenemets-no-valide.component.css'
})
export class ListEvenemetsNoValideComponent implements OnInit ,OnDestroy {

  evenements:any[]=[]
  loading:boolean=false
  message:string|null=null
   private intervalId: any;

  constructor(private evenementService:EvenementService){}

  ngOnInit(): void {
   this.getEvenements()
   this.intervalId = setInterval(() => {
      this.getEvenements();
    }, 50000);
  }
  ngOnDestroy(): void {
       if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  getEvenements(){
     this.loading=true
      this.evenementService.getEvenementsNoValide().subscribe({
        next:(res)=>{
          this.evenements=res
          this.loading=false
        },error:(err)=>{
          console.log(err)
          this.loading=false
        }
      })
  }

  getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}
supprimerEvenement(id:string){
  if(confirm("are you sure ??")){

    this.evenementService.refuserEvenement(id).subscribe({
      next:(res)=>{
        this.message=res.message
        this.getEvenements()
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

}
validerEvenement(id:string){
  if(confirm("are you sure ??")){

    this.evenementService.validerEvenement(id).subscribe({
      next:(res)=>{
        this.message=res.message
        this.getEvenements()
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

}



}
