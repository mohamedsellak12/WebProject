import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-update-categorie',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './update-categorie.component.html',
  styleUrl: './update-categorie.component.css'
})
export class UpdateCategorieComponent {

   @Input() categorie: any; // Reçu depuis le parent
  @Output() updateFinished = new EventEmitter<any>();

  constructor(private categorieService:CategorieService){}


  onSubmit(){
    this.categorieService.updateCategorie(this.categorie.id,this.categorie).subscribe({
      next: (updated) => {
        this.updateFinished.emit(updated); // Émettre l'info vers le parent
      },
      error: (err) => {
        console.error(err);
      }
    })
  }
}
