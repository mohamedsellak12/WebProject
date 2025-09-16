import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-stats-utilisateurs',
  imports: [CommonModule, FormsModule, NgApexchartsModule, LoadingComponent],
  templateUrl: './stats-utilisateurs.component.html',
  styleUrl: './stats-utilisateurs.component.css'
})
export class StatsUtilisateursComponent {
 stats: { clients: number; organisateurs: number } = { clients: 0, organisateurs: 0 };
  chartOptions: any;
  loading:boolean=false

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getStats();
  }

  getStats(): void {
    this.loading=true
    this.http.get<any>('http://localhost:8000/api/utilisateurs/stats').subscribe((res) => {
      this.stats = res;
      this.loading=false
      this.chartOptions = {
        series: [
          {
            name: 'Utilisateurs',
            data: [res.clients, res.organisateurs]
          }
        ],
        chart: {
          type: 'bar',
          height: 350
        },
        xaxis: {
          categories: ['Clients', 'Organisateurs']
        },
        title: {
          text: 'Répartition des utilisateurs par rôle'
        },
        colors: ['#3B82F6', '#F59E0B']
      };
    });
  }
}
