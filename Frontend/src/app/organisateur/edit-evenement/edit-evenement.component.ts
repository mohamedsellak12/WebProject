import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EvenementService } from '../../services/evenement.service';
import { CategorieService } from '../../services/categorie.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { elementAt } from 'rxjs';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-edit-evenement',
  imports: [FormsModule, CommonModule, RouterModule, LoadingComponent],
  templateUrl: './edit-evenement.component.html',
  styleUrl: './edit-evenement.component.css'
})
export class EditEvenementComponent implements OnInit {
evenement:any= {
  titre: '',
  description: '',
  date_debut: '',
  date_fin: '',
  lieu: '',
  categorie_id: null,
  types_billets: []
};
imageFile: File | null = null;
currentImagePath: string = '';


categories:any[]=[]
loading: boolean=false;
message: string|null=null;

constructor(private evenementService:EvenementService,
  private router:Router,
  private categorieService:CategorieService,private route:ActivatedRoute){}
ngOnInit(): void {
  const id = this.route.snapshot.params['id']; 
  this.getEvenementById(id)  
  this.getAllCategories()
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
getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}

getEvenementById(id:string){
  this.evenementService.getEvenementByIdOrga(id).subscribe({
    next: (data) => {
      this.evenement = data; // remplit automatiquement les champs liés par ngModel
      this.currentImagePath=data.image
    },
    error: (err) => {
      console.error('Erreur lors du chargement de l’événement :', err);
    }
  });
}
getAllCategories(){
  this.categorieService.getAllCategories().subscribe({
      next:(res)=>this.categories=res,
    error:(err)=>console.log(err)
  })
}

onSubmit(){
  this.loading = true;

  const formData = new FormData();
  formData.append('_method', 'PUT');
  formData.append('titre', this.evenement.titre || '');
  formData.append('description', this.evenement.description);
  formData.append('date_debut', this.evenement.date_debut);
  formData.append('date_fin', this.evenement.date_fin);
  formData.append('lieu', this.evenement.lieu);
  formData.append('categorie_id', this.evenement.categorie_id);

  // Ajouter une nouvelle image si l'utilisateur l'a changée
  if (this.imageFile) {
    formData.append('image', this.imageFile);
  }else{
    formData.append('current_image',this.currentImagePath)
  }

  // Ajouter les types de billets
  this.evenement.types_billets.forEach((billet: any, index: number) => {
    formData.append(`types_billets[${index}][libelle]`, billet.libelle);
    formData.append(`types_billets[${index}][prix]`, billet.prix.toString());
    formData.append(`types_billets[${index}][nombre_places]`, billet.nombre_places.toString());
  });
  for (const [key, value] of formData.entries()) {
  console.log(`${key}: ${value}`);
}

  this.evenementService.updateEvenement(this.evenement.id,formData).subscribe({
    next: (res) => {
      this.message = res.message;
      this.loading = false;
      this.router.navigate(['/organisateur/single-evenement', this.evenement.id]);
    },
    error: (err) => {
      console.error(err);
      this.loading = false;
    }
  })
}

}
