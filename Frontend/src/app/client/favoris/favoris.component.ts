import { Component, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-favoris',
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './favoris.component.html',
  styleUrl: './favoris.component.css'
})
export class FavorisComponent implements OnInit{
   favoris: any[] = [];
  loading = false;


  constructor(private evenementService:EvenementService){}
  ngOnInit(): void {
      this.getClientFavoris()
  }
  getClientFavoris(){
    this.loading=true
    this.evenementService.getClientFavori().subscribe({
      next:(res)=>{
        this.favoris=res
        this.loading=false
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
   getImageUrl(img: string): string {
    return `http://localhost:8000/storage/${img}`;
  }
}
