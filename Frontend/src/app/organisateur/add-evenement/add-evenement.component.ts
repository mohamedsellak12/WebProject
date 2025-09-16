import { Component } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategorieService } from '../../services/categorie.service';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-add-evenement',
  imports: [FormsModule, CommonModule, LoadingComponent],
  templateUrl: './add-evenement.component.html',
  styleUrl: './add-evenement.component.css'
})
export class AddEvenementComponent {
  evenement: any = {
  titre: '',
  description: '',
  date_debut: '',
  date_fin: '',
  lieu: '',
  categorie_id: null,
  types_billets: []
};
imageFile: File | null = null;
categories: any[] = [];
loading:boolean=false
message:string|null=null


constructor(private evenementService:EvenementService , private categorieService:CategorieService) {
  this.categorieService.getAllCategories().subscribe({
    next:(res)=>this.categories=res,
    error:(err)=>console.log(err)
  })
}

addBillet(){
  this.evenement.types_billets.push({ libelle: '', prix: 0, nombre_places: 1 })
}
removeBillet(i:number){
  this.evenement.types_billets.splice(i,1)
}
onFileSelected(event: any) {
  this.imageFile = event.target.files[0];
}
onSubmit(){
  this.loading=true
   const formData = new FormData();
  formData.append('titre', this.evenement.titre);
  formData.append('description', this.evenement.description);
  formData.append('date_debut', this.evenement.date_debut);
  formData.append('date_fin', this.evenement.date_fin);
  formData.append('lieu', this.evenement.lieu);
  if (this.evenement.categorie_id) {
    formData.append('categorie_id', this.evenement.categorie_id.toString());
  }
  if (this.imageFile) {
    formData.append('image', this.imageFile);
  }
    this.evenement.types_billets.forEach((billet: { libelle: string; prix: number; nombre_places: number }, index: number) => {
    formData.append(`types_billets[${index}][libelle]`, billet.libelle);
    formData.append(`types_billets[${index}][prix]`, billet.prix.toString());
    formData.append(`types_billets[${index}][nombre_places]`, billet.nombre_places.toString());
  });


  
  this.evenementService.addEvenement(formData).subscribe({
     next: res => {
      console.log('Événement créé', res);
      this.message=res.message
      this.loading=false
    },
    error: err => {
      this.loading=false
      console.error('Erreur', err.error.message);
    }
  })
  }
  closeModal(){
    this.message=null
  }

}
