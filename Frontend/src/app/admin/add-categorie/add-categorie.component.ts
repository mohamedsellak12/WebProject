import { Component, EventEmitter, Output } from '@angular/core';
import { CategorieService } from '../../services/categorie.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-categorie',
  imports: [CommonModule ,FormsModule , RouterModule],
  templateUrl: './add-categorie.component.html',
  styleUrl: './add-categorie.component.css'
})
export class AddCategorieComponent {
  categorie:any={}
  error:string|null=null
  @Output() categorieAjoutee = new EventEmitter<any>();
  

  constructor(private categorieService:CategorieService){}



  onSubmit(){
    this.categorieService.addCategorie(this.categorie).subscribe({
      next: (res) => {
        console.log('Catégorie créée :', res);
        // reset ou rediriger
        this.categorie = {};
        this.categorieAjoutee.emit(res.categorie)
      },
      error: (err) => {
        this.error=err.error?.message
        console.error('Erreur lors de l’ajout :', err);
      }
    })
  }

}
