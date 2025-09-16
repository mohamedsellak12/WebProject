import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { EvenementService } from '../../services/evenement.service';
// import { SwiperOptions } from 'swiper/types';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-evenements-recent-slider',
  imports: [CommonModule],
  templateUrl: './evenements-recent-slider.component.html',
  styleUrl: './evenements-recent-slider.component.css'
})
export class EvenementsRecentSliderComponent implements OnInit , OnDestroy {
 evenements: any[] = [];
  groupedEvenements: any[][] = [];
  currentSlide = 0;
  itemsPerSlide = 4;
  intervalId: any;

  constructor(private evenementService: EvenementService) {}

  ngOnInit(): void {
    this.getEventsRecent();
    this.setResponsiveItemsPerSlide();
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  getEventsRecent() {
    this.evenementService.getAllEvenement().subscribe((data) => {
      this.evenements = data.slice(0, 16);
      this.groupEvents();
    });
  }

  setResponsiveItemsPerSlide() {
    const width = window.innerWidth;
    if (width >= 1024) {
      this.itemsPerSlide = 4;
    } else if (width >= 768) {
      this.itemsPerSlide = 2;
    } else {
      this.itemsPerSlide = 1;
    }
  }
   getImageUrl(imagePath: string): string {
  return `http://localhost:8000/storage/${imagePath}`;
}

  @HostListener('window:resize')
  onResize() {
    this.setResponsiveItemsPerSlide();
    this.groupEvents();
  }

  groupEvents() {
    const slides = [];
    for (let i = 0; i < this.evenements.length; i += this.itemsPerSlide) {
      const chunk = this.evenements.slice(i, i + this.itemsPerSlide);
      while (chunk.length < this.itemsPerSlide) {
        chunk.push(null);
      }
      slides.push(chunk);
    }
    this.groupedEvenements = slides;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.groupedEvenements.length;
    }, 5000);
  }
}
