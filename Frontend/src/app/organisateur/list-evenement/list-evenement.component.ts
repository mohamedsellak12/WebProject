import { Component, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-list-evenement',
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './list-evenement.component.html',
  styleUrl: './list-evenement.component.css'
})
export class ListEvenementComponent implements OnInit{
 evenements: any[] = [];
  loading = false;

  constructor(private evenementService: EvenementService) {}

  ngOnInit() {
    this.loading = true;
    this.evenementService.getEvenemenetsByOrganisateur().subscribe({
      next: (res) => {
        this.evenements = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}
getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'valide':
      return 'bg-green-100 text-green-800 px-2 py-1 rounded';
    case 'en_attente':
      return 'bg-gray-200 text-gray-600 px-2 py-1 rounded';
    case 'annule':
      return 'bg-red-100 text-red-800 px-2 py-1 rounded';
    default:
      return 'bg-yellow-100 text-yellow-800 px-2 py-1 rounded';
  }
}

}
