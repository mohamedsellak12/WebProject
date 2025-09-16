import { Component, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { CategorieService } from '../../services/categorie.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EvenementsRecentSliderComponent } from '../evenements-recent-slider/evenements-recent-slider.component';
import { FooterComponent } from "../../shared/footer/footer.component";
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule, FormsModule, FooterComponent, LoadingComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  evenements:any[]=[]
   visibleEvenements: any[] = []; 
  step = 8;                      
  currentIndex = 0; 
  today: Date = new Date(); 
 selectedDateRange: string = '';
  searchTerm: string = '';
  loading:boolean=false
  categories:any[]=[]
  categorieSelectionnee: string='';
  constructor(private evenementService: EvenementService , private categorieService:CategorieService){}

  ngOnInit(): void {
    
     this.getAllEvents()
     this.getAllCategories()
     console.log(this.categorieSelectionnee)
  }

  getAllCategories(){
    this.categorieService.getAllCategories().subscribe({
      next:(res)=>{
        this.categories=res
      }
    })
  }

  getAllEvents(categorie_id: string = ''){
    this.loading=true
      this.visibleEvenements = [];
      this.currentIndex = 0;
     this.evenementService.getAllEvenement(categorie_id,this.searchTerm,this.selectedDateRange).subscribe({
        next:(res)=>{
          this.evenements=res
          this.loading=false
          this.loadMore()
        },
        error:(err)=>{
          console.log(err)
          this.loading=false
        }
      })
  }
  loadMore(){
     const nextIndex = this.currentIndex + this.step;
    const more = this.evenements.slice(this.currentIndex, nextIndex);
    this.visibleEvenements.push(...more);
    this.currentIndex = nextIndex;
  }
  hasMore():boolean{
    return this.currentIndex < this.evenements.length ;
  }
  getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}
isClosed(dateFin: string): boolean {
  return new Date(dateFin) <= this.today;
}
getPrixMin(typesBillets: any[]): number {
  if (!typesBillets || typesBillets.length === 0) return 0;
  return Math.min(...typesBillets.map(tb => tb.prix));
}
onFilterChange() {
  this.getAllEvents(this.categorieSelectionnee);
}
onCategorieClick(id: string='') {
  this.categorieSelectionnee = id;
  this.getAllEvents(id);
   const section = document.getElementById('evenements');
  section?.scrollIntoView({ behavior: 'smooth' });
}
filterByDate(range:string){

  this.selectedDateRange=range
  this.getAllEvents(this.categorieSelectionnee)
   const section = document.getElementById('evenements');
  section?.scrollIntoView({ behavior: 'smooth' });
}

}
