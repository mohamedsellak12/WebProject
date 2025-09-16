import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EvenementService } from '../../services/evenement.service';
import { CommandeService } from '../../services/commande.service';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-rserver-evenement',
  imports: [CommonModule, RouterModule, FormsModule, LoadingComponent],
  templateUrl: './rserver-evenement.component.html',
  styleUrl: './rserver-evenement.component.css'
})
export class RserverEvenementComponent implements OnInit {
event:any
today: Date = new Date(); 
showTicketSelection:boolean=false
loading:boolean=false
isOpen:boolean=false
  constructor(private evenemeentService:EvenementService
     ,private route:ActivatedRoute,
   private  reservationService:CommandeService  
    ){

  }

  ngOnInit(): void {
    // this.loading=true
    const id=this.route.snapshot.paramMap.get('id')||'';
    this.getTheEvenet(id);
    this.event.types_billets = this.event.types_billets.map((b:any) => ({
  ...b,
  quantite: 0
}));

      
  }
  open(){
    this.showTicketSelection=true
  }
  fermer(){
    this.showTicketSelection=false
       this.event.types_billets = this.event.types_billets.map((b:any) => ({
  ...b,
  quantite: 0
}));
  }
  getTheEvenet(id:string){
    this.loading=true
    this.evenemeentService.getEvenementById(id).subscribe({
      next:(res)=>{
        this.loading=false
        this.event=res
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getImageUrl(img:string):string{
    return `http://localhost:8000/storage/${img}`;
  }
  getSelectedBillets(): any {
  return {
    billets: this.event.types_billets
      .filter((b:any) => b.quantite > 0)
      .map((b:any) => ({
        type_billet_id: b.id,
        quantite: b.quantite
      }))
  };
}
getSelectedPaiement(): any {
  return {
    billets: this.event.types_billets
      .filter((b: any) => b.quantite > 0)
      .map((b: any) => ({
        libelle: b.libelle,   // ou b.nom, selon ta structure
        prix: b.prix,         // prix unitaire
        quantite: b.quantite  // quantité sélectionnée
      }))
  };
}

onCancel(){
  this.isOpen=false
}
OnOpen(){
  this.isOpen=true
}
increment(billet: any) {
  billet.quantite = Number(billet.quantite || 0) + 1;}
dincrement(billet: any){
 if (billet.quantite > 0) {
    billet.quantite--;
  }
}
get totalQuantite(): number {
  return this.event.types_billets
    ?.reduce((total:any, b:any) => total + (Number(b.quantite) || 0), 0) || 0;
}
getTotalPrix(): number {
  return this.event.types_billets.reduce((total: number, billet: any) => {
    const quantite = billet.quantite || 0;
    return total + quantite * parseFloat(billet.prix);
  }, 0);
}
isClosed(dateFin: string): boolean {
  return new Date(dateFin) <= this.today;
}


acheter() {
  const data = this.getSelectedBillets();

  if (data.billets.length === 0) {
    alert('Veuillez sélectionner au moins un billet.');
    return;
  }

  this.reservationService.resrver(data).subscribe({
    next: (res) => {
      console.log('Réservation réussie', res);
      alert('Réservation effectuée !');
      const paiementData=this.getSelectedPaiement();
      this.reservationService.creeStripeSession(paiementData).subscribe({
        next:(response)=>{
          window.location.href=response.url
          console.log(response)
        },
        error:(err)=>{
          console.log(err)
        }
      })
    },
    error: (err) => {
      console.error('Erreur API', err);
      alert('Erreur : ' + (err.error?.error || 'Une erreur est survenue'));
    }
  });
}

toggleFavori() {
  if (!this.event) return;

  this.evenemeentService.toggleFavori(this.event.id).subscribe({
    next: (res) => {
      this.event.isLiked = res.liked;

    },
    error: (err) => {
      console.error('Erreur lors du toggle favori', err);
      alert('Erreur lors de la mise à jour du favori');
    }
  });
}



}
