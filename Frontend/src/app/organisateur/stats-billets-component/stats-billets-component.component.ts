import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexTitleSubtitle
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  title: ApexTitleSubtitle;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
};


@Component({
  selector: 'app-stats-billets-component',
  imports: [  CommonModule,
  
    NgApexchartsModule,
    FormsModule],
  templateUrl: './stats-billets-component.component.html',
  styleUrl: './stats-billets-component.component.css'
})
export class StatsBilletsComponentComponent {
   chartOptions: Partial<ChartOptions> | any;
  anneesDisponibles: number[] = [];
  anneeActuelle = new Date().getFullYear();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getStats(this.anneeActuelle);
    this.anneesDisponibles = Array.from({ length: 5 }, (_, i) => this.anneeActuelle - i);
  }

  getStats(annee: number): void {
    const params = new HttpParams().set('annee', annee);
    this.http.get<any[]>('http://localhost:8000/api/stats-billets', { params }).subscribe((data) => {
      const labels = data.map((d) => d.mois);
      const valeurs = data.map((d) => d.quantite);

      this.chartOptions = {
        series: [
          {
            name: 'Billets vendus',
            data: valeurs
          }
        ],
        chart: {
          height: 350,
          type: 'bar',
         
          
        },
        title: {
          text: `Billets vendus par mois (${annee})`
        },
        xaxis: {
          categories: labels
        },
        dataLabels: {
          enabled: true
        },
        stroke: {
          show: true,
          width: 2,
          colors: ['transparent']
        }
      };
    });
  }
}
