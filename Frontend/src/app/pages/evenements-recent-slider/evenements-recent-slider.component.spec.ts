import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvenementsRecentSliderComponent } from './evenements-recent-slider.component';

describe('EvenementsRecentSliderComponent', () => {
  let component: EvenementsRecentSliderComponent;
  let fixture: ComponentFixture<EvenementsRecentSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvenementsRecentSliderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvenementsRecentSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
