import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';
import { AddCategorieComponent } from '../add-categorie/add-categorie.component';
import { UpdateCategorieComponent } from "../update-categorie/update-categorie.component";
import { FormsModule } from '@angular/forms';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-manage-categories',
  imports: [CommonModule, RouterModule, FormsModule, AddCategorieComponent, UpdateCategorieComponent, LoadingComponent],
  templateUrl: './manage-categories.component.html',
  styleUrl: './manage-categories.component.css'
})
export class ManageCategoriesComponent implements OnInit {

  categories:any[]=[]
  showModal:boolean=false
  loading:boolean=false
  selectedCategorie: any=null;
  showEditModal: boolean=false;
  searchTerm: string = '';
  constructor(private categorieService:CategorieService){}
  ngOnInit(): void {
    this.getCategories()
  }
  getCategories() {
  this.loading = true;
  this.categorieService.getAllCategories(this.searchTerm).subscribe({
    next: (res) => {
      this.categories = res;
      this.loading = false;
    },
    error: (err) => {
      console.error(err);
      this.loading = false;
    }
  });
}
searchCategories(){
  this.getCategories()
}

  handleCategorieAjoutee(categorie: any) {
  this.categories.push(categorie);  // ajouter à la liste actuelle
  this.showModal = false;           // fermer la modale
}
editCategorie(cat: any) {
  this.selectedCategorie = { ...cat }; // Cloner les données
  this.showEditModal = true;
}
deleteCategorie(id:any){
  this.categorieService.deleteCategorie(id).subscribe({
     next: () => {
        this.categories = this.categories.filter(cat => cat.id !== id);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression', err);
      }
  })
}
handleUpdateFinished(updatedCat: any) {
  this.getCategories()
  this.showEditModal = false;
}

}
